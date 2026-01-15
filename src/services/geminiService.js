import { CONFIG } from '../config/constants';

export const callGemini = async (apiKey, prompt, imageData = null) => {
    if (!apiKey) {
        alert("Por favor, configure a sua API Key nas definições.");
        return null;
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${CONFIG.GEMINI_MODEL}:generateContent?key=${apiKey}`;

    const contents = [{
        parts: [{ text: prompt }]
    }];

    if (imageData) {
        contents[0].parts.push({
            inlineData: {
                mimeType: "application/pdf",
                data: imageData
            }
        });
    }

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Erro detalhado da API:", errorData);
            throw new Error(errorData.error?.message || 'Falha na API.');
        }

        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text;
    } catch (error) {
        console.error("Erro ao chamar Gemini:", error);
        return `Erro: ${error.message || "Verifique a sua API Key."}`;
    }

};

export const getAvailableModels = async (apiKey) => {
    if (!apiKey) return "Sem API Key";
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.error) throw new Error(data.error.message);
        return data.models?.map(m => m.name).join('\n') || "Nenhum modelo encontrado.";
    } catch (error) {
        return `Erro ao listar modelos: ${error.message}`;
    }
};

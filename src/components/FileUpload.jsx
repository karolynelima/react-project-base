import React from 'react';
import { FileText } from 'lucide-react';

const FileUpload = ({ isProcessing, onFileUpload }) => {
    return (
        <section className="bg-indigo-50 p-6 rounded-2xl border-2 border-dashed border-indigo-200 flex flex-col items-center justify-center text-center">
            <FileText className="w-10 h-10 text-indigo-400 mb-2" />
            <h2 className="text-lg font-semibold text-indigo-900">Importar PDF</h2>
            <label className="mt-2 cursor-pointer bg-white text-indigo-600 px-4 py-2 rounded-full border border-indigo-200 shadow-sm hover:bg-indigo-100 transition-all">
                {isProcessing ? 'A ler...' : 'Selecionar Fatura'}
                <input type="file" accept=".pdf" className="hidden" onChange={onFileUpload} disabled={isProcessing} />
            </label>
        </section>
    );
};

export default FileUpload;

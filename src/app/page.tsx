'use client';

import { useState, useCallback } from 'react';
import { FileText, X, Check, Lock, ChevronDown } from 'lucide-react';
import mammoth from 'mammoth';
import * as XLSX from 'xlsx';
import { diffWords, diffLines } from 'diff';

type FileData = {
  name: string;
  type: string;
  content: string;
};

type DiffPart = {
  value: string;
  added?: boolean;
  removed?: boolean;
};

export default function Home() {
  const [file1, setFile1] = useState<FileData | null>(null);
  const [file2, setFile2] = useState<FileData | null>(null);
  const [diffResult, setDiffResult] = useState<DiffPart[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parseFile = async (file: File): Promise<string> => {
    const ext = file.name.split('.').pop()?.toLowerCase();
    
    if (ext === 'docx') {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      return result.value;
    } else if (ext === 'xlsx' || ext === 'xls') {
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      return XLSX.utils.sheet_to_csv(firstSheet);
    } else if (ext === 'txt' || ext === 'csv') {
      return await file.text();
    } else {
      throw new Error(`Unsupported file type: .${ext}. Please use .docx, .xlsx, .txt, or .csv`);
    }
  };

  const handleFileUpload = useCallback(async (file: File, fileNum: 1 | 2) => {
    setError(null);
    setIsProcessing(true);
    try {
      const content = await parseFile(file);
      const fileData = { name: file.name, type: file.type, content };
      if (fileNum === 1) setFile1(fileData);
      else setFile2(fileData);
    } catch (err: any) {
      setError(err.message || 'Failed to parse file');
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const generateDiff = useCallback(() => {
    if (!file1 || !file2) return;
    setIsProcessing(true);
    // Use word diff for better readability, fallback to line diff for large files
    const result = file1.content.length > 50000 
      ? diffLines(file1.content, file2.content)
      : diffWords(file1.content, file2.content);
    setDiffResult(result);
    setIsProcessing(false);
  }, [file1, file2]);

  const clearFile = (fileNum: 1 | 2) => {
    if (fileNum === 1) setFile1(null);
    else setFile2(null);
    setDiffResult([]);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-6">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">SecureDocDiff</h1>
              <p className="text-sm text-slate-500">100% Client-Side Document Comparison</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-200">
            <Lock className="w-4 h-4" />
            <span className="text-sm font-medium">Your files never leave your browser</span>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
            <X className="w-5 h-5" />
            {error}
          </div>
        )}

        {/* Upload Area */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          {[1, 2].map((num) => {
            const currentFile = num === 1 ? file1 : file2;
            return (
              <div key={num} className="bg-white rounded-xl border-2 border-dashed border-slate-300 p-8 text-center hover:border-indigo-400 transition-colors relative">
                <h3 className="text-lg font-semibold mb-2 text-slate-700">Original Document</h3>
                {currentFile ? (
                  <div className="flex items-center justify-between bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <div className="flex items-center gap-3 text-left min-w-0">
                      <FileText className="w-8 h-8 text-indigo-600 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900 truncate">{currentFile.name}</p>
                        <p className="text-xs text-slate-500">{(currentFile.content.length / 1024).toFixed(1)} KB of text</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => clearFile(num as 1 | 2)}
                      className="p-2 hover:bg-slate-200 rounded-full text-slate-500 hover:text-red-600 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer block py-8">
                    <input 
                      type="file" 
                      className="hidden" 
                      accept=".docx,.xlsx,.xls,.txt,.csv"
                      onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], num as 1 | 2)}
                    />
                    <div className="flex flex-col items-center gap-3">
                      <div className="bg-indigo-50 p-4 rounded-full">
                        <FileText className="w-8 h-8 text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-medium text-indigo-600">Click to upload or drag and drop</p>
                        <p className="text-sm text-slate-500 mt-1">.docx, .xlsx, .txt, or .csv</p>
                      </div>
                    </div>
                  </label>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="text-center mb-12">
          <button
            onClick={generateDiff}
            disabled={!file1 || !file2 || isProcessing}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-10 rounded-lg text-lg transition-all flex items-center gap-2 mx-auto shadow-lg shadow-indigo-200"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Check className="w-5 h-5" />
                Compare Documents
              </>
            )}
          </button>
          <p className="text-sm text-slate-500 mt-3">Processing happens entirely in your browser. No data is sent to our servers.</p>
        </div>

        {/* Diff Results */}
        {diffResult.length > 0 && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">Redline Comparison Results</h2>
              <div className="flex gap-4 text-sm">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-green-100 border border-green-300 rounded"></span> Added</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-red-100 border border-red-300 rounded"></span> Removed</span>
              </div>
            </div>
            <div className="p-6 max-h-[600px] overflow-y-auto font-mono text-sm leading-relaxed whitespace-pre-wrap">
              {diffResult.map((part, index) => (
                <span
                  key={index}
                  className={
                    part.added
                      ? 'bg-green-100 text-green-800 px-1 rounded'
                      : part.removed
                      ? 'bg-red-100 text-red-800 line-through px-1 rounded'
                      : 'text-slate-700'
                  }
                >
                  {part.value}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

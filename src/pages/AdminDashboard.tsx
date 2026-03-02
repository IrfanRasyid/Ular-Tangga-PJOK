import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Save, ArrowLeft, LogOut, Download, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  getAllQuestions, 
  saveQuestion, 
  deleteQuestion, 
  exportQuestionsToJson, 
  importQuestionsFromJson 
} from '../utils/questionsBank';
import { Question } from '../types';

interface NewQuestionState {
  question: string;
  option0: string;
  option1: string;
  option2: string;
  option3: string;
  correctAnswerIndex: number;
  category: string;
  difficulty: number;
}

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [activeTab, setActiveTab] = useState<'list' | 'add'>('list');
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [newQuestion, setNewQuestion] = useState<NewQuestionState>({
    question: '',
    option0: '',
    option1: '',
    option2: '',
    option3: '',
    correctAnswerIndex: 0,
    category: 'Umum',
    difficulty: 1
  });

  useEffect(() => {
    const isAuth = localStorage.getItem('pjok_admin_auth');
    if (!isAuth) {
      navigate('/admin');
      return;
    }
    loadQuestions();
  }, [navigate]);

  const loadQuestions = async () => {
    setLoading(true);
    try {
      const data = await getAllQuestions();
      setQuestions(data);
    } catch (error) {
      console.error('Failed to load questions:', error);
      // Don't alert here to avoid spamming if offline
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('pjok_admin_auth');
    navigate('/');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newQuestion.question || !newQuestion.option0 || !newQuestion.option1) {
      alert('Mohon lengkapi pertanyaan dan minimal 2 opsi jawaban');
      return;
    }

    setLoading(true);
    try {
      const questionToAdd: Omit<Question, 'id'> = {
        question: newQuestion.question,
        options: [
          newQuestion.option0,
          newQuestion.option1,
          newQuestion.option2,
          newQuestion.option3
        ].filter(opt => opt !== ''),
        correctAnswerIndex: Number(newQuestion.correctAnswerIndex),
        category: newQuestion.category,
        difficulty: Number(newQuestion.difficulty)
      };

      await saveQuestion(questionToAdd);
      
      setNewQuestion({
        question: '',
        option0: '',
        option1: '',
        option2: '',
        option3: '',
        correctAnswerIndex: 0,
        category: 'Umum',
        difficulty: 1
      });
      alert('Soal berhasil ditambahkan!');
      setActiveTab('list');
      await loadQuestions();
    } catch (error) {
      console.error('Failed to save question:', error);
      alert('Gagal menyimpan soal. Pastikan koneksi aman.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (id.startsWith('q_')) {
      alert('Soal bawaan tidak dapat dihapus!');
      return;
    }
    
    if (window.confirm('Apakah Anda yakin ingin menghapus soal ini?')) {
      setLoading(true);
      try {
        await deleteQuestion(id);
        await loadQuestions();
      } catch (error) {
        console.error('Failed to delete question:', error);
        alert('Gagal menghapus soal.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    setNewQuestion(prev => ({
      ...prev,
      [`option${index}`]: value
    }));
  };

  const handleExport = async () => {
    await exportQuestionsToJson();
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const json = event.target?.result as string;
        const count = await importQuestionsFromJson(json);
        alert(`Berhasil mengimpor ${count} soal baru!`);
        loadQuestions();
      } catch (error) {
        alert('Gagal mengimpor file. Pastikan format JSON benar.');
      }
    };
    reader.readAsText(file);
    // Reset input
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleExport}
              className="flex items-center px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              title="Download Backup Soal"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
            <button
              onClick={handleImportClick}
              className="flex items-center px-3 py-2 text-sm font-medium text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
              title="Upload Soal dari File"
            >
              <Upload className="w-4 h-4 mr-2" />
              Import
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept=".json" 
              className="hidden" 
            />
            <div className="h-6 w-px bg-gray-300 mx-2"></div>
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveTab('list')}
            disabled={loading}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'list' 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Daftar Soal ({questions.length})
          </button>
          <button
            onClick={() => setActiveTab('add')}
            disabled={loading}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'add' 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Tambah Soal
          </button>
        </div>

        {loading && (
          <div className="flex justify-center my-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Content */}
        {!loading && (
          <AnimatePresence mode="wait">
            {activeTab === 'list' ? (
              <motion.div
                key="list"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-xl shadow-sm overflow-hidden"
              >
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pertanyaan</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kesulitan</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {questions.map((q) => (
                        <tr key={q.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="text-sm font-medium text-gray-900">{q.question}</div>
                            <div className="text-sm text-gray-500 mt-1">
                              Jawab: {q.options[q.correctAnswerIndex]}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                              {q.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {'⭐'.repeat(q.difficulty)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            {!q.id.startsWith('q_') && (
                              <button
                                onClick={() => handleDelete(q.id)}
                                className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded-full transition-colors"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            )}
                            {q.id.startsWith('q_') && (
                              <span className="text-gray-400 text-xs italic">Default</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="add"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-xl shadow-sm p-6 max-w-2xl mx-auto"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pertanyaan</label>
                    <textarea
                      required
                      value={newQuestion.question}
                      onChange={(e) => setNewQuestion({...newQuestion, question: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={3}
                      placeholder="Tulis pertanyaan di sini..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[0, 1, 2, 3].map((index) => (
                      <div key={index}>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Opsi Jawaban {index + 1}
                          {index === Number(newQuestion.correctAnswerIndex) && (
                            <span className="ml-2 text-green-600 text-xs font-bold">(Jawaban Benar)</span>
                          )}
                        </label>
                        <div className="flex">
                          <input
                            type="radio"
                            name="correctAnswer"
                            checked={Number(newQuestion.correctAnswerIndex) === index}
                            onChange={() => setNewQuestion({...newQuestion, correctAnswerIndex: index})}
                            className="mt-3 mr-2"
                          />
                          <input
                            required
                            type="text"
                            value={(newQuestion as any)[`option${index}`]}
                            onChange={(e) => handleOptionChange(index, e.target.value)}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                              Number(newQuestion.correctAnswerIndex) === index 
                                ? 'border-green-500 bg-green-50' 
                                : 'border-gray-300'
                            }`}
                            placeholder={`Pilihan ${index + 1}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                      <select
                        value={newQuestion.category}
                        onChange={(e) => setNewQuestion({...newQuestion, category: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="Umum">Umum</option>
                        <option value="Kesehatan">Kesehatan</option>
                        <option value="Olahraga Tim">Olahraga Tim</option>
                        <option value="Atletik">Atletik</option>
                        <option value="Kebugaran">Kebugaran</option>
                        <option value="Organisasi">Organisasi</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tingkat Kesulitan</label>
                      <select
                        value={newQuestion.difficulty}
                        onChange={(e) => setNewQuestion({...newQuestion, difficulty: Number(e.target.value)})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="1">Mudah (1 Bintang)</option>
                        <option value="2">Sedang (2 Bintang)</option>
                        <option value="3">Sulit (3 Bintang)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex items-center px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <span className="animate-spin h-5 w-5 border-b-2 border-white rounded-full mr-2"></span>
                      ) : (
                        <Save className="w-5 h-5 mr-2" />
                      )}
                      Simpan Soal
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;

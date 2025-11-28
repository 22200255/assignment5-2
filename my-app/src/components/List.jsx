import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'https://6916d63ca7a34288a27e9151.mockapi.io/word';

const List = () => {
    const [words, setWords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const fetchWords = useCallback(async () => {
        try {
            setLoading(true);
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('데이터 로드 실패');
            const data = await response.json();
            setWords(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchWords();
    }, [fetchWords]);

    const handleDelete = useCallback(async (e, id) => {
        e.stopPropagation(); 
        if (window.confirm("정말로 삭제하시겠습니까?")) {
            try {
                await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                fetchWords(); 
            } catch (error) {
                alert("삭제 중 오류가 발생했습니다.");
            }
        }
    }, [fetchWords]);

    const filteredWords = useMemo(() => {
        const filtered = words.filter(word => {
            const term = searchTerm.toLowerCase();
            return (
                word.word.toLowerCase().includes(term) || 
                word.meaning.includes(term)
            );
        });
        return filtered.sort((a, b) => Number(b.id) - Number(a.id));
    }, [words, searchTerm]);

    const renderStars = (count) => (
        <span style={{color: '#FFD700', fontSize: '1.2rem', textShadow: '1px 1px 2px rgba(0,0,0,0.1)'}}>
            {'★'.repeat(count)}
            <span style={{color: '#e0e0e0'}}>{'★'.repeat(3 - count)}</span>
        </span>
    );

    const getStatusBadge = (status) => {
        switch(status) {
            case '암기 완료': return 'bg-success';
            case '암기 중': return 'bg-warning text-dark';
            default: return 'bg-secondary';
        }
    };

    return (
        <div className="container mt-4">
            <div className="custom-card">
                <div className="card-header-custom">
                    <h2 className="text-center mb-0 fw-bold">✨ 나만의 단어장</h2>
                    <p className="text-center mb-0 opacity-75 small">My Vocabulary Note</p>
                </div>

                <div className="card-body p-4">
                    <div className="row g-3 mb-4">
                        <div className="col-md-8">
                            <div className="input-group">
                                <span className="input-group-text bg-white border-end-0">🔍</span>
                                <input 
                                    type="text" 
                                    className="form-control border-start-0 ps-0" 
                                    placeholder="단어 또는 의미 검색..." 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{boxShadow: 'none'}}
                                />
                            </div>
                        </div>
                        <div className="col-md-4 text-end">
                            <button className="btn btn-custom btn-primary-custom w-100" onClick={() => navigate('/create')}>
                                + 새 단어 추가
                            </button>
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-hover align-middle table-borderless">
                            <thead className="table-light text-secondary" style={{borderBottom: '2px solid #eee'}}>
                                <tr>
                                    <th className="py-3">단어</th>
                                    <th className="py-3">의미</th>
                                    <th className="py-3">상태</th>
                                    <th className="py-3">중요도</th>
                                    <th className="py-3 text-center">관리</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="5" className="text-center p-5 text-muted">데이터를 불러오는 중... ⏳</td></tr>
                                ) : filteredWords.length === 0 ? (
                                    <tr><td colSpan="5" className="text-center p-5 text-muted">
                                        {searchTerm ? "검색 결과가 없어요 😢" : "등록된 단어가 없습니다. 추가해보세요!"}
                                    </td></tr>
                                ) : (
                                    filteredWords.map(item => (
                                        <tr key={item.id} style={{cursor: 'pointer'}} onClick={() => navigate(`/detail/${item.id}`)}>
                                            <td className="fw-bold text-primary" data-label="단어" style={{fontSize: '1.1rem'}}>{item.word}</td>
                                            <td data-label="의미" className="text-dark">{item.meaning}</td>
                                            <td data-label="상태">
                                                <span className={`badge badge-custom ${getStatusBadge(item.status)}`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td data-label="중요도">{renderStars(item.importance)}</td>
                                            <td data-label="관리" className="actions text-center" onClick={e => e.stopPropagation()}>
                                                <button className="btn btn-sm btn-outline-primary me-2 rounded-pill px-3" onClick={() => navigate(`/update/${item.id}`)}>수정</button>
                                                <button className="btn btn-sm btn-outline-danger rounded-pill px-3" onClick={(e) => handleDelete(e, item.id)}>삭제</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default List;
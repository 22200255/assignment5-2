import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_URL = 'https://6916d63ca7a34288a27e9151.mockapi.io/word';

const Detail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [word, setWord] = useState(null);

    useEffect(() => {
        fetch(`${API_URL}/${id}`)
            .then(res => res.json())
            .then(data => setWord(data));
    }, [id]);

    if (!word) return <div className="text-center p-5 text-muted"><h5>데이터를 불러오는 중... ⏳</h5></div>;

    return (
        <div className="container mt-5">
            <div className="custom-card mx-auto" style={{maxWidth: '600px'}}>
                <div className="card-header-custom text-center">
                    <h4 className="mb-0">📖 단어 상세 정보</h4>
                </div>
                <div className="card-body p-5">
                    <div className="text-center mb-5">
                        <h1 className="fw-bold text-primary mb-2" style={{fontSize: '2.5rem'}}>{word.word}</h1>
                        <h4 className="text-muted">{word.meaning}</h4>
                    </div>
                    
                    <div className="bg-light p-4 rounded-3 mb-4">
                        <h6 className="text-uppercase text-secondary fw-bold mb-3" style={{fontSize: '0.8rem'}}>Example</h6>
                        <p className="fs-5 fst-italic mb-0">"{word.example || "등록된 예문이 없습니다."}"</p>
                    </div>

                    <div className="row text-center g-3">
                        <div className="col-4">
                            <div className="p-3 border rounded-3 h-100">
                                <div className="text-muted small mb-1">상태</div>
                                <span className={`badge rounded-pill ${word.status === '암기 완료' ? 'bg-success' : 'bg-secondary'}`}>
                                    {word.status}
                                </span>
                            </div>
                        </div>
                        <div className="col-4">
                            <div className="p-3 border rounded-3 h-100">
                                <div className="text-muted small mb-1">중요도</div>
                                <div className="text-warning">{'★'.repeat(word.importance)}</div>
                            </div>
                        </div>
                        <div className="col-4">
                            <div className="p-3 border rounded-3 h-100">
                                <div className="text-muted small mb-1">등록일</div>
                                <div className="fw-bold">{word.reg_date}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="card-footer bg-white p-4 border-0 d-flex justify-content-center gap-3">
                    <button className="btn btn-light btn-custom px-4" onClick={() => navigate('/list')}>목록</button>
                    <button className="btn btn-warning btn-custom px-4 text-white" onClick={() => navigate(`/update/${id}`)}>수정</button>
                </div>
            </div>
        </div>
    );
};

export default Detail;
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_URL = 'https://6916d63ca7a34288a27e9151.mockapi.io/word';

const Update = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        word: '', meaning: '', example: '', status: '', importance: '', reg_date: ''
    });
    const [lastSaved, setLastSaved] = useState(null); 
    const [statusMsg, setStatusMsg] = useState(''); 

    const wordRef = useRef(null);
    const meaningRef = useRef(null);

    useEffect(() => {
        fetch(`${API_URL}/${id}`)
            .then(res => res.json())
            .then(data => setFormData(data))
            .catch(e => console.error(e));
    }, [id]);

    const handleRealtimeUpdate = async (e) => {
        const { name, value } = e.target;
        const updatedData = { ...formData, [name]: value };
        setFormData(updatedData);

        if (name === 'word' && !value) {
            wordRef.current.style.borderColor = 'red';
            setStatusMsg('⚠️ 단어 입력 필요');
            return;
        }
        if (name === 'word') wordRef.current.style.borderColor = '#ced4da';
        if (name === 'meaning' && !value) {
            meaningRef.current.style.borderColor = 'red';
            setStatusMsg('⚠️ 의미 입력 필요');
            return;
        }
        if (name === 'meaning') meaningRef.current.style.borderColor = '#ced4da';

        try {
            setStatusMsg('저장 중... 💾');
            const res = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData)
            });

            if (res.ok) {
                const now = new Date();
                setLastSaved(now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
                setStatusMsg('✅ 저장됨');
                setTimeout(() => setStatusMsg(''), 2000);
            } else {
                setStatusMsg('❌ 실패');
            }
        } catch (err) {
            setStatusMsg('❌ 에러');
        }
    };

    return (
        <div className="container mt-4">
            <div className="custom-card p-4 shadow-lg" style={{maxWidth: '700px', margin: '0 auto'}}>
                <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                    <h3 className="fw-bold text-success mb-0">📝 단어 수정</h3>
                    <div className="text-end">
                        {lastSaved && <small className="text-muted d-block" style={{fontSize: '0.8rem'}}>최근 저장: {lastSaved}</small>}
                        <span className={`fw-bold ${statusMsg.includes('실패') || statusMsg.includes('필요') ? 'text-danger' : 'text-primary'}`}>
                            {statusMsg}
                        </span>
                    </div>
                </div>

                <div className="alert alert-success bg-opacity-10 border-0 d-flex align-items-center mb-4">
                    <span className="fs-4 me-2">💡</span>
                    <small>별도의 저장 버튼 없이 <strong>입력하는 즉시 자동으로 저장</strong>됩니다.</small>
                </div>

                <div className="mb-3">
                    <label className="form-label fw-bold">단어</label>
                    <input ref={wordRef} type="text" className="form-control" name="word" value={formData.word} onChange={handleRealtimeUpdate} />
                </div>
                <div className="mb-3">
                    <label className="form-label fw-bold">의미</label>
                    <input ref={meaningRef} type="text" className="form-control" name="meaning" value={formData.meaning} onChange={handleRealtimeUpdate} />
                </div>
                <div className="mb-3">
                    <label className="form-label fw-bold">예문</label>
                    <textarea className="form-control" name="example" rows="3" value={formData.example} onChange={handleRealtimeUpdate}></textarea>
                </div>
                <div className="row mb-4">
                    <div className="col-md-6">
                        <label className="form-label fw-bold">상태</label>
                        <select className="form-select" name="status" value={formData.status} onChange={handleRealtimeUpdate}>
                            <option value="미암기">미암기</option>
                            <option value="암기 중">암기 중</option>
                            <option value="암기 완료">암기 완료</option>
                        </select>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label fw-bold">중요도</label>
                        <select className="form-select" name="importance" value={formData.importance} onChange={handleRealtimeUpdate}>
                            <option value="1">★</option>
                            <option value="2">★★</option>
                            <option value="3">★★★</option>
                        </select>
                    </div>
                </div>
                <div className="mb-4">
                     <label className="form-label fw-bold">등록일</label>
                     <input type="date" className="form-control" name="reg_date" value={formData.reg_date} onChange={handleRealtimeUpdate} />
                </div>
                
                <div className="d-grid">
                    <button className="btn btn-secondary btn-custom" onClick={() => navigate('/list')}>
                        목록으로 돌아가기
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Update;
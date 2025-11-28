import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'https://6916d63ca7a34288a27e9151.mockapi.io/word';

const Create = () => {
    const navigate = useNavigate();
    
    // useRef를 이용한 DOM 접근
    const wordRef = useRef(null);
    const meaningRef = useRef(null);
    const exampleRef = useRef(null);
    const statusRef = useRef(null);
    const importanceRef = useRef(null);
    const dateRef = useRef(null);

    const handleSubmit = async () => {
        // [UseRef] 유효성 체크
        if (!wordRef.current.value) { alert("단어를 입력하세요"); wordRef.current.focus(); return; }
        if (!meaningRef.current.value) { alert("의미를 입력하세요"); meaningRef.current.focus(); return; }
        if (!statusRef.current.value) { alert("상태를 선택하세요"); statusRef.current.focus(); return; }
        if (!importanceRef.current.value) { alert("중요도를 선택하세요"); importanceRef.current.focus(); return; }
        if (!dateRef.current.value) { alert("날짜를 선택하세요"); dateRef.current.focus(); return; }

        const newWord = {
            word: wordRef.current.value,
            meaning: meaningRef.current.value,
            example: exampleRef.current.value,
            status: statusRef.current.value,
            importance: importanceRef.current.value,
            reg_date: dateRef.current.value
        };

        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newWord)
        });

        alert("저장되었습니다!");
        navigate('/list');
    };

    return (
        <div className="card p-4">
            <h3>새 단어 추가 (UseRef Validation)</h3>
            <div className="mb-3">
                <label className="form-label">단어</label>
                <input ref={wordRef} type="text" className="form-control" />
            </div>
            <div className="mb-3">
                <label className="form-label">의미</label>
                <input ref={meaningRef} type="text" className="form-control" />
            </div>
            <div className="mb-3">
                <label className="form-label">예문</label>
                <textarea ref={exampleRef} className="form-control" rows="3"></textarea>
            </div>
            <div className="row mb-3">
                <div className="col">
                    <label className="form-label">상태</label>
                    <select ref={statusRef} className="form-select">
                        <option value="">선택</option>
                        <option value="미암기">미암기</option>
                        <option value="암기 중">암기 중</option>
                        <option value="암기 완료">암기 완료</option>
                    </select>
                </div>
                <div className="col">
                    <label className="form-label">중요도</label>
                    <select ref={importanceRef} className="form-select">
                        <option value="">선택</option>
                        <option value="1">★</option>
                        <option value="2">★★</option>
                        <option value="3">★★★</option>
                    </select>
                </div>
            </div>
            <div className="mb-3">
                <label className="form-label">등록일</label>
                <input ref={dateRef} type="date" className="form-control" />
            </div>
            <div className="d-flex justify-content-end gap-2">
                <button className="btn btn-secondary" onClick={() => navigate('/list')}>취소</button>
                <button className="btn btn-primary" onClick={handleSubmit}>저장하기</button>
            </div>
        </div>
    );
};

export default Create;
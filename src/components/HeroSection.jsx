import React, { useState } from 'react';

const HeroSection = ({ onUpload }) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            onUpload(files[0]);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files.length > 0) {
            onUpload(e.target.files[0]);
        }
    };

    return (
        <section className="relative overflow-hidden pt-24 pb-32 lg:pt-40 lg:pb-48">
            {/* Background Decoration - More Dynamic */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-white">
                <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] rounded-full bg-gradient-to-tr from-indigo-100/60 to-purple-100/60 blur-[100px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-blue-100/50 to-teal-100/50 blur-[80px]"></div>

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 bg-repeat"></div>
            </div>

            <div className="container mx-auto px-4 text-center relative z-10">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50/80 backdrop-blur-sm rounded-full border border-indigo-100 shadow-sm animate-fade-in hover:shadow-md transition-shadow cursor-default">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                    2026 최신 ATS 알고리즘 업데이트 완료
                </div>

                {/* Main Headline */}
                <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-8 tracking-tight leading-[1.2] animate-slide-up">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500">서류 광탈</span>, 이유가 뭘까요?<br />
                    AI로 <span className="relative z-10 inline-block">
                        합격 확률
                        <svg className="absolute w-full h-4 -bottom-1 left-0 text-yellow-300 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" opacity="0.6" />
                        </svg>
                    </span>을 높이세요.
                </h1>

                {/* Subheadline */}
                <p className="text-xl lg:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up break-keep" style={{ animationDelay: '0.1s' }}>
                    채용 담당자가 보기도 전에 <b>75%의 이력서가 AI에 의해 걸러집니다.</b>
                    <br className="hidden md:block" />
                    <span className="text-slate-900 font-semibold">구글, 네이버, 카카오</span>가 쓰는 채용 시스템 기준으로 진단해 드립니다.
                </p>

                {/* Upload Area - Glassmorphism */}
                <div
                    className={`
                        group relative max-w-2xl mx-auto p-12 transition-all duration-500
                        rounded-3xl border-2 border-dashed
                        ${isDragging
                            ? 'border-indigo-500 bg-indigo-50/60 scale-[1.02] shadow-2xl shadow-indigo-500/20'
                            : 'border-slate-300 bg-white/50 backdrop-blur-md hover:border-indigo-400 hover:shadow-xl'
                        }
                    `}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    <div className="flex flex-col items-center justify-center space-y-8 relative z-10">
                        {/* Icon */}
                        <div className={`
                            w-20 h-20 rounded-2xl flex items-center justify-center text-3xl shadow-lg
                            bg-gradient-to-br from-indigo-500 to-purple-600 text-white
                            transform transition-transform duration-500
                            ${isDragging ? 'rotate-12 scale-110' : 'group-hover:scale-105 group-hover:-rotate-3'}
                        `}>
                            📄
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold text-slate-800 break-keep">
                                여기에 이력서 파일을 놓으세요
                            </h3>
                            <p className="text-slate-500 font-medium">
                                PDF, Word, HWP, 텍스트 파일 지원 (최대 5MB)
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-4 w-full max-w-xs relative group cursor-pointer z-50">
                            {/* Visual Button */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-200 pointer-events-none"></div>
                            <label className="relative w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center transition-all active:scale-95 shadow-xl cursor-pointer z-50">
                                <svg className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                </svg>
                                내 이력서 무료 진단하기
                                {/* Hidden Input - Remove accept to allow all files first, or extend it */}
                                <input
                                    type="file"
                                    className="hidden"
                                    onChange={handleFileChange}
                                // Removed specific accept for now to fix user issue, or use broader one:
                                // accept=".pdf,.doc,.docx,.txt,.rtf,.hwp"
                                />
                            </label>

                            <span className="text-xs text-slate-400 font-medium uppercase tracking-widest">
                                *회원가입 없이 즉시 확인 가능
                            </span>
                        </div>
                    </div>
                </div>

                {/* Social Proof - Logos */}
                <div className="mt-20 flex flex-col items-center gap-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                    <p className="text-slate-400 text-sm font-semibold tracking-widest uppercase break-keep">
                        주요 기업 채용 시스템(ATS) 완벽 대응
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                        {['Greenhouse', 'Lever', 'Workday', 'Taleo', 'iCIMS'].map(ats => (
                            <span key={ats} className="text-xl lg:text-2xl font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-default">
                                {ats}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;

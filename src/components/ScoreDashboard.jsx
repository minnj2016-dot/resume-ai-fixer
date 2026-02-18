import React, { useEffect, useState } from 'react';

const ScoreDashboard = ({ score = 0, isPremium = false, onUpgrade }) => {
    const [animatedScore, setAnimatedScore] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = score;
        const duration = 1500;
        const increment = end / (duration / 16); // 60fps

        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setAnimatedScore(end);
                clearInterval(timer);
            } else {
                setAnimatedScore(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [score]);

    // Circle params
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference - (animatedScore / 100) * circumference;

    const getScoreColor = (s) => {
        if (s < 50) return { text: 'text-rose-500', stroke: 'stroke-rose-500', bg: 'bg-rose-50', label: '개선 필요' };
        if (s < 80) return { text: 'text-amber-500', stroke: 'stroke-amber-500', bg: 'bg-amber-50', label: '나쁘지 않음' };
        return { text: 'text-emerald-500', stroke: 'stroke-emerald-500', bg: 'bg-emerald-50', label: '합격 수준' };
    };

    const colorProps = getScoreColor(score);

    return (
        <div className="max-w-5xl mx-auto animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Score Card */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-slate-200 text-center relative overflow-hidden ring-4 ring-slate-50/50">
                        <div className={`absolute top-0 left-0 w-full h-2 ${colorProps.bg.replace('bg-', 'bg-gradient-to-r from-transparent via-')} to-transparent opacity-50`}></div>

                        <h3 className="text-slate-500 font-semibold uppercase tracking-wider text-sm mb-6">ATS 적합도 점수</h3>

                        <div className="relative w-48 h-48 mx-auto mb-6">
                            {/* Background Circle */}
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="50%" cy="50%" r={radius}
                                    className="stroke-slate-100" strokeWidth="12" fill="none"
                                />
                                {/* Progress Circle */}
                                <circle
                                    cx="50%" cy="50%" r={radius}
                                    className={`transition-all duration-1000 ease-out ${colorProps.stroke}`}
                                    strokeWidth="12" strokeLinecap="round" fill="none"
                                    style={{ strokeDasharray: circumference, strokeDashoffset: dashOffset }}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className={`text-6xl font-bold tracking-tighter ${colorProps.text}`}>
                                    {animatedScore}
                                </span>
                            </div>
                        </div>

                        <div className={`inline-block px-4 py-1 rounded-full text-sm font-bold mb-4 ${colorProps.bg} ${colorProps.text}`}>
                            {colorProps.label}
                        </div>

                        <p className="text-slate-400 text-sm break-keep">
                            주요 대기업 및 글로벌 기업의 50가지 채용 알고리즘 기준
                        </p>
                    </div>
                </div>

                {/* Right Column: Detailed Breakdown */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-slate-200 h-full">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-bold text-slate-800">발견된 주요 문제점</h3>
                            {!isPremium && (
                                <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-lg text-xs font-bold uppercase">
                                    무료 미리보기
                                </span>
                            )}
                        </div>

                        <div className="space-y-4 relative">
                            {/* Lock Overlay */}
                            {!isPremium && (
                                <div className="absolute inset-0 z-10 backdrop-blur-[2px] bg-white/60 flex flex-col items-center justify-center text-center p-6 rounded-2xl border border-white/50">
                                    <div className="bg-slate-900/90 text-white p-8 rounded-3xl shadow-2xl max-w-md backdrop-blur-xl border border-white/10 transform hover:scale-105 transition-transform duration-300">
                                        <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-500/30 text-3xl">
                                            🔓
                                        </div>
                                        <h4 className="text-2xl font-bold mb-3">상세 리포트 잠금 해제</h4>
                                        <p className="text-slate-300 mb-8 leading-relaxed break-keep">
                                            당신의 이력서에는 서류 탈락을 유발하는 <span className="text-white font-bold">3가지 치명적 오류</span>가 있습니다. 지금 바로 수정 방법을 확인하세요.
                                        </p>
                                        <button
                                            onClick={onUpgrade}
                                            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-500/25 transition-all active:scale-95 flex items-center justify-center gap-2"
                                        >
                                            <span>내 이력서 즉시 수정하기</span>
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                        </button>
                                        <p className="text-[10px] text-slate-400 mt-4 uppercase tracking-widest">
                                            1회 결제 • 평생 소장
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Simulation Items (Blurred or Visible based on Premium) */}
                            {[
                                { title: "핵심 역량 키워드 누락", desc: "직무 기술서(JD)에 명시된 필수 키워드 4개가 발견되지 않았습니다.", type: "critical" },
                                { title: "포맷팅 오류 발생", desc: "표(Table) 사용으로 인해 구형 ATS가 내용을 인식하지 못할 수 있습니다.", type: "warning" },
                                { title: "연락처 정보 파싱 실패", desc: "이메일 형식이 비표준이거나 가려져 있어 AI가 읽을 수 없습니다.", type: "warning" }
                            ].map((item, idx) => (
                                <div key={idx} className={`flex items-start p-5 rounded-2xl border ${item.type === 'critical' ? 'bg-rose-50 border-rose-100' : 'bg-amber-50 border-amber-100'}`}>
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mr-4 shrink-0 shadow-sm ${item.type === 'critical' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>
                                        {item.type === 'critical' ? '⚠️' : '⚡'}
                                    </div>
                                    <div>
                                        <h4 className={`font-bold text-lg mb-1 ${item.type === 'critical' ? 'text-rose-800' : 'text-amber-800'}`}>{item.title}</h4>
                                        <p className={`${item.type === 'critical' ? 'text-rose-600' : 'text-amber-600'} text-sm leading-relaxed break-keep`}>{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScoreDashboard;

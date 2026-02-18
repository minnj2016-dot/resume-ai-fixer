import React, { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import ScoreDashboard from './components/ScoreDashboard';
import PricingModal from './components/PricingModal';
import LoginModal from './components/LoginModal';
import AuthService from './services/AuthService';


function App() {
    const [file, setFile] = useState(null);
    const [score, setScore] = useState(0);
    const [isExamining, setIsExamining] = useState(false);
    const [isPremium, setIsPremium] = useState(false);
    const [showPricing, setShowPricing] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Listen for auth state changes
        const unsubscribe = AuthService.subscribeToAuthChanges((currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    const handleLoginClick = () => {
        setShowLogin(true);
    };

    const handleLogout = async () => {
        try {
            await AuthService.logout();
            setFile(null); // Reset when logging out
            setIsPremium(false);
        } catch (error) {
            console.error(error);
        }
    };

    const handleUpload = (uploadedFile) => {
        setFile(uploadedFile);
        setIsExamining(true);

        // Simulate AI Analysis
        setTimeout(() => {
            setScore(30 + Math.floor(Math.random() * 50)); // Random score (30-80)
            setIsExamining(false);
        }, 2000);
    };

    const handlePremiumUpgrade = () => {
        // 비회원 결제 허용
        setShowPricing(true);
    };

    // PayPal 연결
    const handleUnlock = () => {
        setShowPricing(false);
        setIsPremium(true);
        alert("결제가 완료되었습니다! 프리미엄 기능이 잠금 해제되었습니다.");
    };

    return (
        <div className="min-h-screen flex flex-col font-sans text-neutral-900 bg-white selection:bg-indigo-100 selection:text-indigo-900">

            {/* Modals */}
            <PricingModal
                isOpen={showPricing}
                onClose={() => setShowPricing(false)}
                onSuccess={handleUnlock}
            />
            <LoginModal
                isOpen={showLogin}
                onClose={() => setShowLogin(false)}
            />

            {/* Navigation */}
            <nav className="fixed w-full z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setFile(null)}>
                        <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20">R</div>
                        <span className="text-xl font-bold text-slate-800 tracking-tight">이력서Fixer.ai</span>
                    </div>
                    <div>
                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-slate-600 hidden sm:inline-block">
                                    반갑습니다, {user.email}님
                                </span>
                                {isPremium ? (
                                    <span className="text-sm font-bold text-amber-500 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">PRO</span>
                                ) : (
                                    <button
                                        onClick={() => setShowPricing(true)}
                                        className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                                    >
                                        업그레이드
                                    </button>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    로그아웃
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={handleLoginClick}
                                className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-all shadow-md active:scale-95"
                            >
                                로그인
                            </button>
                        )}
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-grow pt-20">
                {!file ? (
                    <HeroSection onUpload={handleUpload} />
                ) : (
                    <div className="container mx-auto px-4 py-12 animate-fade-in">

                        {/* Analysis Status / Dashboard */}
                        {isExamining ? (
                            <div className="max-w-xl mx-auto text-center pt-20">
                                <div className="relative w-32 h-32 mx-auto mb-12">
                                    <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                                    <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
                                    <div className="absolute inset-0 flex items-center justify-center text-4xl animate-pulse">
                                        🤖
                                    </div>
                                </div>
                                <h3 className="text-3xl font-bold text-slate-800 mb-4">이력서를 분석 중입니다...</h3>
                                <div className="space-y-2 text-slate-500">
                                    <p className="animate-pulse">연락처 정보 파싱 중...</p>
                                    <p className="animate-pulse" style={{ animationDelay: '0.5s' }}>50,000개 이상의 직무 설명과 대조 중...</p>
                                    <p className="animate-pulse" style={{ animationDelay: '1s' }}>핵심 키워드 밀도 분석 중...</p>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="max-w-5xl mx-auto mb-8 flex items-center justify-between">
                                    <button
                                        onClick={() => setFile(null)}
                                        className="flex items-center text-slate-500 hover:text-indigo-600 transition-colors font-medium"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                                        </svg>
                                        새 파일 업로드
                                    </button>
                                </div>

                                <ScoreDashboard
                                    score={score}
                                    isPremium={isPremium}
                                    onUpgrade={handlePremiumUpgrade}
                                />
                            </>
                        )}
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-slate-100 py-12 mt-20">
                <div className="container mx-auto px-6 text-center text-slate-400 text-sm">
                    <p className="mb-4">&copy; {new Date().getFullYear()} ResumeFixer.ai. 실리콘밸리 퀄리티.</p>
                </div>
            </footer>
        </div>
    );
}

export default App;

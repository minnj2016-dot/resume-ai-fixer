import React from 'react';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

const PricingModal = ({ isOpen, onClose, onSuccess }) => {
    if (!isOpen) return null;

    // PayPal Options
    const initialOptions = {
        "client-id": "test", // 'test' for sandbox, replace with live ID later
        currency: "USD",
        intent: "capture",
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            {/* Backdrop */}
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

            <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-0">
                <div className="relative transform overflow-hidden rounded-3xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-slate-100">

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors p-2 rounded-full hover:bg-slate-100"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div className="bg-white px-4 pb-4 pt-5 sm:p-8 sm:pb-6">
                        <div className="text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 mb-6">
                                <span className="text-4xl">🚀</span>
                            </div>
                            <h3 className="text-2xl font-bold leading-6 text-slate-900 mb-2" id="modal-title">
                                프로 버전으로 업그레이드
                            </h3>
                            <p className="text-sm text-slate-500 mb-8 break-keep">
                                지금 즉시 상세 피드백을 확인하고, 3분 만에 합격하는 이력서로 수정하세요.
                            </p>

                            {/* Features List */}
                            <ul className="text-left space-y-4 mb-8 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                <li className="flex items-start">
                                    <svg className="h-5 w-5 text-indigo-500 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-slate-700 text-sm font-medium">3가지 치명적 오류 상세 분석</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="h-5 w-5 text-indigo-500 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-slate-700 text-sm font-medium">ATS 알고리즘 맞춤 키워드 최적화</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="h-5 w-5 text-indigo-500 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-slate-700 text-sm font-medium">수정된 리포트 PDF 즉시 다운로드</span>
                                </li>
                            </ul>

                            {/* Price */}
                            <div className="mb-8">
                                <span className="text-4xl font-extrabold text-slate-900">$2.99</span>
                                <span className="text-slate-400 text-sm font-medium ml-2">/ 1회 결제 (평생 소장)</span>
                            </div>

                            {/* PayPal Button Container */}
                            <div className="w-full">
                                <PayPalScriptProvider options={initialOptions}>
                                    <PayPalButtons
                                        style={{ layout: "vertical", shape: "rect", borderRadius: 10 }}
                                        createOrder={(data, actions) => {
                                            return actions.order.create({
                                                purchase_units: [{
                                                    amount: {
                                                        value: "2.99"
                                                    },
                                                    description: "ResumeFixer Pro Upgrade"
                                                }]
                                            });
                                        }}
                                        onApprove={async (data, actions) => {
                                            const details = await actions.order.capture();
                                            console.log("Transaction completed by " + details.payer.name.given_name);
                                            onSuccess();
                                        }}
                                        onError={(err) => {
                                            console.error("PayPal Checkout onError", err);
                                            alert("결제에 실패했습니다. 다시 시도해주세요.");
                                        }}
                                    />
                                </PayPalScriptProvider>
                            </div>

                            <p className="mt-4 text-xs text-slate-400 break-keep">
                                PayPal을 통한 안전한 결제. 구독이 아닌 1회성 요금입니다.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PricingModal;

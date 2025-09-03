import React, { useState } from "react";
import Header from "./Header";
import { Heart, Coffee, Gift, Star, CreditCard, Smartphone, QrCode, Copy, Check } from 'lucide-react';

function Donate() {
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('momo');
  const [copied, setCopied] = useState('');

  const predefinedAmounts = [10, 25, 50, 100, 200, 500];

  const paymentDetails = {
    momo: {
      name: 'Mobile Money (MTN/Vodafone)',
      number: '+233 24 123 4567',
      accountName: 'Aklade Bismark Marco'
    },
    bank: {
      name: 'Bank Transfer',
      accountNumber: '1234567890',
      bankName: 'GCB Bank',
      accountName: 'Aklade Bismark Marco'
    },
    crypto: {
      name: 'Bitcoin',
      address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
      network: 'Bitcoin Network'
    }
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleDonate = () => {
    const amount = customAmount || selectedAmount;
    alert(`Thank you for your generous donation of GH₵${amount}! Redirecting to payment...`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header/>
      
      {/* Main content with proper spacing */}
      <div className="px-6 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-teal-100 dark:bg-teal-900/30 p-4 rounded-full">
              <Heart className="h-12 w-12 text-teal-600 dark:text-teal-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Support the Developer</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            If you find SyncFinance helpful in managing your finances, consider supporting its development. 
            Your donation helps keep the app free and continuously improving.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Donation Form */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                <Coffee className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                Make a Donation
              </h2>

              {/* Amount Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Select Amount (GH₵)</label>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {predefinedAmounts.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => {
                        setSelectedAmount(amount);
                        setCustomAmount('');
                      }}
                      className={`p-3 rounded-lg border-2 transition-colors ${
                        selectedAmount === amount && !customAmount
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300'
                          : 'border-gray-200 dark:border-gray-600 hover:border-teal-300 dark:hover:border-teal-500 text-gray-900 dark:text-white'
                      }`}
                    >
                      GH₵{amount}
                    </button>
                  ))}
                </div>
                
                <div className="relative">
                  <input
                    type="number"
                    placeholder="Custom amount"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(0);
                    }}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                  <span className="absolute left-3 top-3 text-gray-500 dark:text-gray-400">GH₵</span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Payment Method</label>
                <div className="space-y-3">
                  <label className="flex items-center p-3 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                    <input
                      type="radio"
                      value="momo"
                      checked={paymentMethod === 'momo'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3 text-teal-600"
                    />
                    <Smartphone className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900 dark:text-white">Mobile Money (MTN/Vodafone)</span>
                  </label>
                  
                  <label className="flex items-center p-3 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                    <input
                      type="radio"
                      value="bank"
                      checked={paymentMethod === 'bank'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3 text-teal-600"
                    />
                    <CreditCard className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900 dark:text-white">Bank Transfer</span>
                  </label>
                  
                  <label className="flex items-center p-3 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                    <input
                      type="radio"
                      value="crypto"
                      checked={paymentMethod === 'crypto'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3 text-teal-600"
                    />
                    <QrCode className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900 dark:text-white">Cryptocurrency</span>
                  </label>
                </div>
              </div>

              {/* Donation Button */}
              <button
                onClick={handleDonate}
                className="w-full bg-teal-500 hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center gap-2"
              >
                <Heart className="h-5 w-5" />
                Donate GH₵{customAmount || selectedAmount}
              </button>
            </div>

            {/* Payment Details */}
            <div className="space-y-6">
              {/* Current Payment Method Details */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {paymentDetails[paymentMethod].name}
                </h3>
                
                <div className="space-y-3">
                  {paymentMethod === 'momo' && (
                    <>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Phone Number:</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-gray-900 dark:text-white">{paymentDetails.momo.number}</span>
                          <button
                            onClick={() => copyToClipboard(paymentDetails.momo.number, 'momo')}
                            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                          >
                            {copied === 'momo' ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4 text-gray-500 dark:text-gray-400" />}
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Account Name:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{paymentDetails.momo.accountName}</span>
                      </div>
                    </>
                  )}

                  {paymentMethod === 'bank' && (
                    <>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Bank:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{paymentDetails.bank.bankName}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Account Number:</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-gray-900 dark:text-white">{paymentDetails.bank.accountNumber}</span>
                          <button
                            onClick={() => copyToClipboard(paymentDetails.bank.accountNumber, 'bank')}
                            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                          >
                            {copied === 'bank' ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4 text-gray-500 dark:text-gray-400" />}
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Account Name:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{paymentDetails.bank.accountName}</span>
                      </div>
                    </>
                  )}

                  {paymentMethod === 'crypto' && (
                    <>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Network:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{paymentDetails.crypto.network}</span>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <span className="text-sm text-gray-600 dark:text-gray-400 block mb-2">Wallet Address:</span>
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-white dark:bg-gray-600 text-gray-900 dark:text-white p-2 rounded border border-gray-200 dark:border-gray-500 flex-1 break-all">
                            {paymentDetails.crypto.address}
                          </code>
                          <button
                            onClick={() => copyToClipboard(paymentDetails.crypto.address, 'crypto')}
                            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                          >
                            {copied === 'crypto' ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4 text-gray-500 dark:text-gray-400" />}
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Why Donate */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Why Donate?
                </h3>
                <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Keep SyncFinance free for everyone</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Support continuous development and new features</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Help cover hosting and maintenance costs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Show appreciation for the developer's work</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Enable faster bug fixes and improvements</span>
                  </li>
                </ul>
              </div>

              {/* Thank You Message */}
              <div className="bg-gradient-to-r from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-teal-200 dark:border-teal-700">
                <h3 className="text-lg font-semibold text-teal-800 dark:text-teal-300 mb-2">Thank You! 🙏</h3>
                <p className="text-sm text-teal-700 dark:text-teal-400">
                  Every donation, no matter the size, is deeply appreciated and helps make SyncFinance better for everyone. 
                  Your support motivates continued development and innovation.
                </p>
              </div>
            </div>
          </div>

          {/* Alternative Support Methods */}
          <div className="mt-12 text-center">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Other Ways to Support</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                <Star className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Rate the App</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Leave a positive review and help others discover SyncFinance</p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                <Gift className="h-8 w-8 text-purple-500 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Share with Friends</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Recommend SyncFinance to friends and family who need financial management</p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                <Heart className="h-8 w-8 text-red-500 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Provide Feedback</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Share suggestions and report bugs to help improve the app</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Donate;

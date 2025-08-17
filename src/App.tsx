
import React, { useState, useCallback } from 'react'
import { Copy, RefreshCw, Shield, Eye, EyeOff, Instagram } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import toast, { Toaster } from 'react-hot-toast'

interface PasswordConfig {
  length: number
  includeUppercase: boolean
  includeLowercase: boolean
  includeNumbers: boolean
  includeSymbols: boolean
  excludeSimilar: boolean
}

const CHARSET = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
  similar: 'il1Lo0O'
}

function App() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(true)
  const [config, setConfig] = useState<PasswordConfig>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
    excludeSimilar: false
  })

  const generatePassword = useCallback(() => {
    let charset = ''
    
    if (config.includeUppercase) charset += CHARSET.uppercase
    if (config.includeLowercase) charset += CHARSET.lowercase
    if (config.includeNumbers) charset += CHARSET.numbers
    if (config.includeSymbols) charset += CHARSET.symbols
    
    if (config.excludeSimilar) {
      charset = charset.split('').filter(char => !CHARSET.similar.includes(char)).join('')
    }
    
    if (!charset) {
      toast.error('Selecione pelo menos um tipo de caractere!')
      return
    }
    
    let result = ''
    for (let i = 0; i < config.length; i++) {
      result += charset.charAt(Math.floor(Math.random() * charset.length))
    }
    
    setPassword(result)
    toast.success('Nova senha gerada!')
  }, [config])

  const copyToClipboard = async () => {
    if (!password) {
      toast.error('Gere uma senha primeiro!')
      return
    }
    
    try {
      await navigator.clipboard.writeText(password)
      toast.success('Senha copiada para a área de transferência!')
    } catch (err) {
      toast.error('Erro ao copiar senha')
    }
  }

  const getPasswordStrength = () => {
    if (!password) return { level: 0, text: '', color: '' }
    
    let score = 0
    if (password.length >= 8) score += 1
    if (password.length >= 12) score += 1
    if (/[a-z]/.test(password)) score += 1
    if (/[A-Z]/.test(password)) score += 1
    if (/[0-9]/.test(password)) score += 1
    if (/[^A-Za-z0-9]/.test(password)) score += 1
    
    if (score <= 2) return { level: score, text: 'Fraca', color: 'bg-red-500' }
    if (score <= 4) return { level: score, text: 'Média', color: 'bg-yellow-500' }
    return { level: score, text: 'Forte', color: 'bg-green-500' }
  }

  const strength = getPasswordStrength()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: { 
            background: '#1f2937', 
            color: '#fff',
            borderRadius: '12px',
            fontSize: '14px',
            maxWidth: '90vw'
          }
        }}
      />
      
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        {/* Instagram Link - Responsive positioning */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="fixed top-3 right-3 sm:top-4 sm:right-4 lg:top-6 lg:right-6 z-50"
        >
          <a
            href="https://www.instagram.com/eae_d0uglao/profilecard/?igsh=MWplcWR3bndpaGsweg=="
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
            title="Seguir no Instagram"
          >
            <Instagram size={18} className="sm:w-6 sm:h-6" />
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          {/* Header - Mobile optimized */}
          <div className="text-center mb-6 sm:mb-8">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4 sm:mb-6"
            >
              <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </motion.div>
            
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 sm:mb-3 px-2">
              Gerador de Senhas
            </h1>
            <p className="text-base sm:text-lg text-gray-600 px-4">
              Crie senhas seguras e personalizadas para proteger suas contas
            </p>
          </div>

          {/* Password Display - Mobile optimized */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 mb-4 sm:mb-6 border border-gray-100 mx-2 sm:mx-0"
          >
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Senha Gerada</h2>
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="p-2 text-gray-500 hover:text-gray-700 transition-colors touch-manipulation"
              >
                {showPassword ? <EyeOff size={18} className="sm:w-5 sm:h-5" /> : <Eye size={18} className="sm:w-5 sm:h-5" />}
              </button>
            </div>
            
            <div className="relative">
              <div className="bg-gray-50 rounded-lg p-3 sm:p-4 border-2 border-dashed border-gray-200 min-h-[50px] sm:min-h-[60px] flex items-center">
                <AnimatePresence mode="wait">
                  {password ? (
                    <motion.span
                      key={password}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`font-mono text-sm sm:text-base lg:text-lg break-all leading-relaxed ${
                        showPassword ? 'text-gray-800' : 'text-transparent bg-gray-800 rounded select-none'
                      }`}
                      style={!showPassword ? { textShadow: '0 0 8px rgba(0,0,0,0.5)' } : {}}
                    >
                      {showPassword ? password : '●'.repeat(password.length)}
                    </motion.span>
                  ) : (
                    <span className="text-gray-400 italic text-sm sm:text-base">
                      Clique em "Gerar Senha" para criar uma nova senha
                    </span>
                  )}
                </AnimatePresence>
              </div>
              
              {password && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={copyToClipboard}
                  className="absolute top-1 right-1 sm:top-2 sm:right-2 p-2 sm:p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-lg touch-manipulation"
                >
                  <Copy size={14} className="sm:w-4 sm:h-4" />
                </motion.button>
              )}
            </div>

            {/* Password Strength - Mobile optimized */}
            {password && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 sm:mt-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs sm:text-sm font-medium text-gray-600">Força da Senha</span>
                  <span className={`text-xs sm:text-sm font-semibold ${
                    strength.text === 'Forte' ? 'text-green-600' : 
                    strength.text === 'Média' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {strength.text}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(strength.level / 6) * 100}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-2 rounded-full ${strength.color}`}
                  />
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Configuration Panel - Mobile optimized */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 mb-4 sm:mb-6 border border-gray-100 mx-2 sm:mx-0"
          >
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6">Configurações</h2>
            
            {/* Password Length - Mobile optimized */}
            <div className="mb-4 sm:mb-6">
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <label className="text-sm font-medium text-gray-700">
                  Comprimento da Senha
                </label>
                <span className="text-lg sm:text-xl font-bold text-blue-600">
                  {config.length}
                </span>
              </div>
              <input
                type="range"
                min="4"
                max="50"
                value={config.length}
                onChange={(e) => setConfig({...config, length: parseInt(e.target.value)})}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider touch-manipulation"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>4</span>
                <span>50</span>
              </div>
            </div>

            {/* Character Options - Mobile optimized grid */}
            <div className="grid grid-cols-1 gap-3 sm:gap-4">
              {[
                { key: 'includeUppercase', label: 'Letras Maiúsculas (A-Z)', example: 'ABC' },
                { key: 'includeLowercase', label: 'Letras Minúsculas (a-z)', example: 'abc' },
                { key: 'includeNumbers', label: 'Números (0-9)', example: '123' },
                { key: 'includeSymbols', label: 'Símbolos (!@#$)', example: '!@#' },
              ].map((option) => (
                <motion.label
                  key={option.key}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center p-3 sm:p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition-colors touch-manipulation"
                >
                  <input
                    type="checkbox"
                    checked={config[option.key as keyof PasswordConfig] as boolean}
                    onChange={(e) => setConfig({...config, [option.key]: e.target.checked})}
                    className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 rounded focus:ring-blue-500 focus:ring-2 touch-manipulation"
                  />
                  <div className="ml-2 sm:ml-3">
                    <div className="text-sm font-medium text-gray-800">{option.label}</div>
                    <div className="text-xs text-gray-500 font-mono">{option.example}</div>
                  </div>
                </motion.label>
              ))}
            </div>

            {/* Exclude Similar Characters - Mobile optimized */}
            <motion.label
              whileHover={{ scale: 1.005 }}
              className="flex items-center p-3 sm:p-4 bg-yellow-50 rounded-lg cursor-pointer hover:bg-yellow-100 active:bg-yellow-200 transition-colors mt-3 sm:mt-4 touch-manipulation"
            >
              <input
                type="checkbox"
                checked={config.excludeSimilar}
                onChange={(e) => setConfig({...config, excludeSimilar: e.target.checked})}
                className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 rounded focus:ring-yellow-500 focus:ring-2 touch-manipulation"
              />
              <div className="ml-2 sm:ml-3">
                <div className="text-sm font-medium text-gray-800">
                  Excluir Caracteres Similares
                </div>
                <div className="text-xs text-gray-600">
                  Remove i, l, 1, L, o, 0, O para evitar confusão
                </div>
              </div>
            </motion.label>
          </motion.div>

          {/* Generate Button - Mobile optimized */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={generatePassword}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 sm:py-4 px-4 sm:px-6 rounded-xl font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl active:shadow-md transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 mx-2 sm:mx-0 touch-manipulation"
          >
            <RefreshCw size={20} className="sm:w-6 sm:h-6" />
            Gerar Nova Senha
          </motion.button>

          {/* Security Tips - Mobile optimized */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-6 sm:mt-8 bg-blue-50 rounded-xl p-4 sm:p-6 border border-blue-200 mx-2 sm:mx-0"
          >
            <h3 className="text-base sm:text-lg font-semibold text-blue-800 mb-2 sm:mb-3">
              💡 Dicas de Segurança
            </h3>
            <ul className="text-xs sm:text-sm text-blue-700 space-y-1 sm:space-y-2">
              <li>• Use senhas únicas para cada conta importante</li>
              <li>• Senhas com pelo menos 12 caracteres são mais seguras</li>
              <li>• Combine diferentes tipos de caracteres</li>
              <li>• Considere usar um gerenciador de senhas</li>
              <li>• Nunca compartilhe suas senhas por email ou mensagem</li>
            </ul>
          </motion.div>

          {/* Footer with Instagram - Mobile optimized */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-6 sm:mt-8 text-center px-4"
          >
            <p className="text-gray-500 text-xs sm:text-sm mb-3 sm:mb-4">
              Desenvolvido com 💜 para sua segurança digital
            </p>
            <a
              href="https://www.instagram.com/eae_d0uglao/profilecard/?igsh=MWplcWR3bndpaGsweg=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-purple-600 active:text-purple-700 transition-colors touch-manipulation text-sm sm:text-base"
            >
              <Instagram size={18} className="sm:w-5 sm:h-5" />
              <span>@eae_d0uglao</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default App

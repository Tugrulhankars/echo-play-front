import React from 'react'
import * as Yup from 'yup'
import { useFormik } from 'formik'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { login, selectAuthStatus, selectAuthError } from '../redux/slice/authSlice'

const validationSchema = Yup.object({
  email: Yup.string().email('Geçerli bir e-posta adresi giriniz').required('E-posta gereklidir'),
  password: Yup.string().required('Şifre gereklidir'),
})

function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const authStatus = useSelector(selectAuthStatus)
  const authError = useSelector(selectAuthError)

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        const resultAction = await dispatch(login(values))
        
        if (login.fulfilled.match(resultAction)) {
          navigate('/')
        } else {
          console.log('Login başarısız:', resultAction.payload || resultAction.error)
        }
      } catch (error) {
        console.error('Login error:', error)
      }
    }
  })

  const getFieldError = (fieldName) => {
    return formik.touched[fieldName] && formik.errors[fieldName] ? formik.errors[fieldName] : null
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-pink-50">
      {/* Sol taraf (Login formu) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <div className="flex items-center justify-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <span className="text-2xl font-bold text-gray-800 ml-3">EchoPlay</span>
            </div>
            <h2 className="text-center text-2xl font-bold tracking-tight text-gray-900">
              Hesabınıza giriş yapın
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Müzik dünyasına hoş geldiniz
            </p>
          </div>

          <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm">
            <form onSubmit={formik.handleSubmit} className="space-y-6">
              {/* Error Message */}
              {authError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {authError}
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  E-posta adresi
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`block w-full rounded-lg border px-3 py-2.5 text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 sm:text-sm ${
                    getFieldError('email') ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="ornek@email.com"
                />
                {getFieldError('email') && (
                  <p className="mt-1 text-sm text-red-600">{getFieldError('email')}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Şifre
                  </label>
                  <div className="text-sm">
                    <a href="#" className="font-semibold text-pink-600 hover:text-pink-500">
                      Şifremi unuttum?
                    </a>
                  </div>
                </div>
                <input
                  type="password"
                  name="password"
                  id="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`block w-full rounded-lg border px-3 py-2.5 text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 sm:text-sm ${
                    getFieldError('password') ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Şifrenizi girin"
                />
                {getFieldError('password') && (
                  <p className="mt-1 text-sm text-red-600">{getFieldError('password')}</p>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  disabled={authStatus === 'loading'}
                  className={`flex w-full justify-center rounded-lg px-3 py-2.5 text-sm font-semibold text-white transition ${
                    authStatus === 'loading'
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700'
                  }`}
                >
                  {authStatus === 'loading' ? (
                    <div className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Giriş yapılıyor...
                    </div>
                  ) : (
                    'Giriş Yap'
                  )}
                </button>
              </div>
            </form>

            <p className="mt-8 text-center text-sm text-gray-500">
              Hesabınız yok mu?{" "}
              <a href="/register" className="font-semibold text-pink-600 hover:text-pink-500">
                Hemen kayıt olun
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Sağ taraf (Görsel) */}
      <div className="w-1/2 hidden lg:flex items-center justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-600/20"></div>
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Müzik tutkunları"
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h3 className="text-3xl font-bold mb-4">Müzik Dünyasına Hoş Geldiniz</h3>
            <p className="text-xl opacity-90">Hesabınıza giriş yapın ve müziklerinizi keşfedin</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
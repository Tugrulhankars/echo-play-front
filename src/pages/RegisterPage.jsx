/* eslint-disable no-unused-vars */
import React from 'react'
import * as Yup from 'yup'
import {useFormik} from 'formik'
import {useSelector} from 'react-redux'
import { useDispatch } from 'react-redux'
import { register, selectRegisterStatus, selectRegisterError } from '../redux/slice/authSlice'
import { useNavigate } from 'react-router-dom'

const validationSchema = Yup.object({
  firstName: Yup.string().required('Ad gereklidir'),
  lastName: Yup.string().required('Soyad gereklidir'),
  email: Yup.string().email('Geçerli bir e-posta adresi giriniz').required('E-posta gereklidir'),
  password: Yup.string().min(6, 'Şifre en az 6 karakter olmalıdır').required('Şifre gereklidir'),
  passwordConfirm: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Şifreler eşleşmiyor')
    .required('Şifre tekrarı gereklidir'),
})

function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const registerStatus = useSelector(selectRegisterStatus)
  const registerError = useSelector(selectRegisterError)

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      passwordConfirm: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      console.log('Form submitted with values:', values)
      try {
        // passwordConfirm'ı çıkar çünkü backend'e göndermeye gerek yok
        const { passwordConfirm, ...registerData } = values
        console.log('Sending to backend:', registerData)
        const resultAction = await dispatch(register(registerData))
        console.log('Result action:', resultAction)
        
        if (register.fulfilled.match(resultAction)) {
          alert('Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz.')
          navigate('/login')
        } else {
          console.log('Kayıt başarısız:', resultAction.payload || resultAction.error)
        }
      } catch (error) {
        console.error('Register error:', error)
      }
    }
  })

  const getFieldError = (fieldName) => {
    return formik.touched[fieldName] && formik.errors[fieldName] ? formik.errors[fieldName] : null
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-pink-50">
      {/* Sol: Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <form onSubmit={formik.handleSubmit} className="bg-white shadow-lg rounded-xl p-10 w-full max-w-md space-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Kayıt Ol</h2>
            <p className="text-gray-600">Hesabınızı oluşturun ve müzik dünyasına katılın</p>
          </div>

          {/* Error Message */}
          {registerError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {registerError}
            </div>
          )}

          <div className="flex space-x-4">
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Ad</label>
              <input
                type="text"
                name="firstName"
                value={formik.values.firstName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`mt-1 block w-full h-10 rounded-lg border px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 sm:text-sm ${
                  getFieldError('firstName') ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Adınız"
              />
              {getFieldError('firstName') && (
                <p className="mt-1 text-sm text-red-600">{getFieldError('firstName')}</p>
              )}
            </div>
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Soyad</label>
              <input
                type="text"
                name="lastName"
                value={formik.values.lastName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`mt-1 block w-full h-10 rounded-lg border px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 sm:text-sm ${
                  getFieldError('lastName') ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Soyadınız"
              />
              {getFieldError('lastName') && (
                <p className="mt-1 text-sm text-red-600">{getFieldError('lastName')}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-posta</label>
            <input
              type="email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`mt-1 block w-full h-10 rounded-lg border px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 sm:text-sm ${
                getFieldError('email') ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="ornek@email.com"
            />
            {getFieldError('email') && (
              <p className="mt-1 text-sm text-red-600">{getFieldError('email')}</p>
            )}
          </div>

         

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Şifre</label>
            <input
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`mt-1 block w-full h-10 rounded-lg border px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 sm:text-sm ${
                getFieldError('password') ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="En az 6 karakter"
            />
            {getFieldError('password') && (
              <p className="mt-1 text-sm text-red-600">{getFieldError('password')}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Şifre Tekrarı</label>
            <input
              type="password"
              name="passwordConfirm"
              value={formik.values.passwordConfirm}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`mt-1 block w-full h-10 rounded-lg border px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 sm:text-sm ${
                getFieldError('passwordConfirm') ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Şifrenizi tekrar girin"
            />
            {getFieldError('passwordConfirm') && (
              <p className="mt-1 text-sm text-red-600">{getFieldError('passwordConfirm')}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={registerStatus === 'loading'}
            className={`w-full h-12 rounded-lg font-semibold transition ${
              registerStatus === 'loading'
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700'
            } text-white`}
          >
            {registerStatus === 'loading' ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Kayıt Olunuyor...
              </div>
            ) : (
              'Kayıt Ol'
            )}
          </button>

          <p className="text-center text-sm text-gray-600">
            Zaten hesabınız var mı?{' '}
            <a href="/login" className="text-pink-600 hover:text-pink-700 font-medium">
              Giriş Yap
            </a>
          </p>
        </form>
      </div>

      {/* Sağ: Görsel */}
      <div className="hidden md:block w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-600/20"></div>
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Müzik tutkunları"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h3 className="text-3xl font-bold mb-4">Müzik Dünyasına Katılın</h3>
            <p className="text-xl opacity-90">Binlerce ses dosyasını keşfedin</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
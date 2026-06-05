import { Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import { ModalProvider } from './context/ModalContext';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import MainLayout from './layout/MainLayout';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Teachers from './pages/Teachers';
import Classes from './pages/Classes';
import GroupDetail from './pages/GroupDetail';
import AddStudentsToGroup from './pages/AddStudentsToGroup';
import CreateHomework from './pages/CreateHomework';
import Students from './pages/Students';
import Gifts from './pages/Gifts';
import Management from './pages/Management';
import Subscription from './pages/Subscription';

// YANGI QO'SHILGAN IMTIHON SAHIFALARI IMPORTLARI
import CreateExam from './pages/CreateExam';
import ExamDetail from './pages/ExamDetail';
import ExamReview from './pages/ExamReview';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ModalProvider>
          <Routes>
            {/* Ochiq marshrutlar (Login) */}
            <Route element={<PublicRoute />}>
              <Route path="/login" element={<Login />} />
            </Route>
            
            {/* Himoyalangan marshrutlar (Tizimga kirgandan keyin) */}
            <Route element={<ProtectedRoute />}>
              <Route element={<MainLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="teachers" element={<Teachers />} />
                
                {/* Sinflar / Guruhlar bo'limi */}
                <Route path="classes">
                  <Route index element={<Classes />} />
                  <Route path=":id" element={<GroupDetail />} />
                  <Route path=":id/add-students" element={<AddStudentsToGroup />} />
                  <Route path=":id/homework/create" element={<CreateHomework />} />
                  
                  {/* YANGI IMTIHON PATH'LARI (Pixel-Perfect manzillar) */}
                  {/* Imtihon yaratish: /classes/:id/exam/make */}
                  <Route path=":id/exam/make" element={<CreateExam />} />
                  
                  {/* Imtihon ichidagi tablar ro'yxati: /classes/exams/:id */}
                  <Route path="exams/:id" element={<ExamDetail />} />
                  
                  {/* Bitta talabani baholash oynasi: /classes/exams/:id/review/:studentId */}
                  <Route path="exams/:id/review/:studentId" element={<ExamReview />} />
                </Route>
                
                <Route path="students" element={<Students />} />
                <Route path="gifts" element={<Gifts />} />
                <Route path="management" element={<Management />} />
                <Route path="subscription" element={<Subscription />} />
              </Route>
            </Route>
            
            {/* Noto'g'ri yo'l kiritilganda Bosh sahifaga qaytarish */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ModalProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
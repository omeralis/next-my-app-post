import LoginFormComponent from "@/components/LoginForm";

 
export default function LoginPage() {
  return (
    <div className="p-4 flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-4 flex text-gray-700">User Login</h1>
      <div className="p-6 max-w-md bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden">
        <LoginFormComponent />
      </div>
    </div>
  );
}

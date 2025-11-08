import LoginForm from './partials/LoginForm';

const Login = () => {
  return (
    <div className="relative flex items-center justify-center min-h-screen w-full bg-[#F9F9FB] overflow-hidden">
      <div className="absolute -left-60 -top-60 w-[50rem] h-[50rem] bg-[#FFBABA66] blur-[200px] rounded-full" />
      <div className="absolute -right-60 -bottom-60 w-[50rem] h-[50rem] bg-[#B1B1FF] blur-[500px] rounded-full" />

      {/* Login Form */}
      <LoginForm />
    </div>
  );
};

export default Login;

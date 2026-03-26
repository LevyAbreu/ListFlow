'use client';

import { useState } from "react";
import { Github, Mail, Ghost, Chrome, Lock } from "lucide-react";
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginScreen() {
  const { loginAsGhost } = useAuth();
  const router = useRouter();

  // Estados do formulário
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Estados de erro
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);

  // Login com E-mail e Senha
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setEmailError("");
    setPasswordError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/");
    } catch (error: any) {
      // Tratamento de erros específicos do Firebase
      if (error.code === "auth/user-not-found" || error.code === "auth/invalid-email") {
        setEmailError("E-mail não registrado");
      } else if (error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
        setPasswordError("Senha incorreta");
      } else {
        setEmailError("Ocorreu um erro ao tentar entrar");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
    router.push("/");
  };

  const handleGhostLogin = () => {
    loginAsGhost();
    router.push("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary p-4">
      <div className="w-full max-w-md space-y-6 bg-secondary p-8 rounded-3xl border border-border shadow-xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-text-main">Bem-vindo ao ListFlow</h1>
          <p className="text-text-muted mt-2">Organize suas compras com inteligência</p>
        </div>

        {/* Formulário de Login Convencional */}
        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <div className={`flex items-center gap-3 p-3 bg-primary rounded-xl border transition-all ${emailError ? 'border-danger animate-shake' : 'border-border focus-within:border-accent'}`}>
              <Mail size={20} className={emailError ? 'text-danger' : 'text-text-muted'} />
              <input 
                type="email" 
                placeholder="Seu e-mail"
                className="bg-transparent outline-none w-full text-text-main text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            {emailError && <p className="text-danger text-xs mt-1 ml-2 font-medium">{emailError}</p>}
          </div>

          <div>
            <div className={`flex items-center gap-3 p-3 bg-primary rounded-xl border transition-all ${passwordError ? 'border-danger animate-shake' : 'border-border focus-within:border-accent'}`}>
              <Lock size={20} className={passwordError ? 'text-danger' : 'text-text-muted'} />
              <input 
                type="password" 
                placeholder="Sua senha"
                className="bg-transparent outline-none w-full text-text-main text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {passwordError && <p className="text-danger text-xs mt-1 ml-2 font-medium">{passwordError}</p>}
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full p-4 bg-accent text-white rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-accent/20 disabled:opacity-50"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border"></span></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-secondary px-2 text-text-muted font-medium">Ou continue com</span></div>
        </div>

        {/* Opções Sociais e Ghost */}
        <div className="grid grid-cols-2 gap-4">
          <button onClick={handleGoogleLogin} className="flex items-center justify-center gap-2 p-3 border border-border rounded-xl hover:bg-primary transition-colors text-text-main font-semibold">
            <Chrome size={20} className="text-danger" /> Google
          </button>
          
          <button onClick={handleGhostLogin} className="flex items-center justify-center gap-2 p-3 border border-border rounded-xl hover:bg-primary transition-colors text-text-main font-semibold">
            <Ghost size={20} className="text-accent" /> Ghost
          </button>
        </div>
        
        <p className="w-full text-center text-sm text-text-muted font-medium mt-4">
          Não tem uma conta? <button className="text-accent font-bold hover:underline">Registre-se</button>
        </p>
      </div>
    </div>
  );
}
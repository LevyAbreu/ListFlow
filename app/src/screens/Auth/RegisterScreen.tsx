'use client';

import { useState } from "react";
import { Mail, Lock, User, ArrowLeft } from "lucide-react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useRouter } from "next/navigation";

export default function RegisterScreen() {
  const router = useRouter();

  // Estados do formulário
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // Estados de erro e loading
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Validação básica de senha
    if (password !== confirmPassword) {
      setError("As senhas não coincidem");
      setLoading(false);
      return;
    }

    try {
      // 1. Cria o usuário no Firebase
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // 2. Atualiza o perfil com o nome do usuário
      await updateProfile(userCredential.user, {
        displayName: name
      });

      // 3. Redireciona para o Dashboard
      router.push("/");
    } catch (err: any) {
      if (err.code === "auth/email-already-in-use") {
        setError("Este e-mail já está em uso");
      } else if (err.code === "auth/weak-password") {
        setError("A senha deve ter pelo menos 6 caracteres");
      } else {
        setError("Erro ao criar conta. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary p-4">
      <div className="w-full max-w-md space-y-6 bg-secondary p-8 rounded-3xl border border-border shadow-xl">
        
        <button 
          onClick={() => router.back()} 
          className="flex items-center gap-2 text-text-muted hover:text-accent transition-colors text-sm font-medium"
        >
          <ArrowLeft size={16} /> Voltar para o Login
        </button>

        <div className="text-center">
          <h1 className="text-3xl font-bold text-text-main">Criar Conta</h1>
          <p className="text-text-muted mt-2">Junte-se ao ListFlow hoje</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          {/* Campo Nome */}
          <div className="flex items-center gap-3 p-3 bg-primary rounded-xl border border-border focus-within:border-accent transition-all">
            <User size={20} className="text-text-muted" />
            <input 
              type="text" 
              placeholder="Seu nome completo"
              className="bg-transparent outline-none w-full text-text-main text-sm"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Campo E-mail */}
          <div className="flex items-center gap-3 p-3 bg-primary rounded-xl border border-border focus-within:border-accent transition-all">
            <Mail size={20} className="text-text-muted" />
            <input 
              type="email" 
              placeholder="Seu melhor e-mail"
              className="bg-transparent outline-none w-full text-text-main text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Campo Senha */}
          <div className="flex items-center gap-3 p-3 bg-primary rounded-xl border border-border focus-within:border-accent transition-all">
            <Lock size={20} className="text-text-muted" />
            <input 
              type="password" 
              placeholder="Crie uma senha"
              className="bg-transparent outline-none w-full text-text-main text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Confirmar Senha */}
          <div className={`flex items-center gap-3 p-3 bg-primary rounded-xl border transition-all ${error === "As senhas não coincidem" ? 'border-danger' : 'border-border focus-within:border-accent'}`}>
            <Lock size={20} className={error === "As senhas não coincidem" ? 'text-danger' : 'text-text-muted'} />
            <input 
              type="password" 
              placeholder="Confirme sua senha"
              className="bg-transparent outline-none w-full text-text-main text-sm"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-danger text-xs text-center font-medium">{error}</p>}

          <button 
            type="submit"
            disabled={loading}
            className="w-full p-4 bg-accent text-white rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-accent/20 disabled:opacity-50"
          >
            {loading ? "Criando conta..." : "Finalizar Cadastro"}
          </button>
        </form>
      </div>
    </div>
  );
}
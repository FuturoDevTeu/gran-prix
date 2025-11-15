import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Sidebar } from '../sidebar/sidebar';
import { AtividadeService } from '../../services/atividadeService';
import { AtividadeResponse} from '../../types/AtividadeResponse';
import { Equipe } from '../../services/equipe';

interface Funcionario {
  nome: string;
  fotos: File[];
}


@Component({
  selector: 'app-forms',
  standalone: true,
  imports: [CommonModule, FormsModule, Sidebar],
  templateUrl: './forms.html',
  styleUrls: ['./forms.css']
})
export class FormsComponent implements OnInit {

  traducaoEPI: any = {
  "Gloves": "Luvas",
  "Boots": "Botas",
  "Helmet": "Capacete",
  "Vest": "Colete",
  "Reflective Vest": "Colete Refletivo",
  "Safety Glasses": "Óculos de Proteção",
  "Mask": "Máscara",
  "Ear Protection": "Protetor Auricular",
  "Harness": "Cinto de Segurança",
};
  atividades: AtividadeResponse[] = [];
  mostrarModal = false;
  atividadeSelecionada: AtividadeResponse | null = null;
  loading = false;

  
  fotos: File[] = [];

  funcionarios: Funcionario[] = [];
  novoFuncionario: Funcionario = { nome: '', fotos: [] };

  resultadoIA: any = null;
  mostrarModalResultado = false;

  constructor(private atividadeService: AtividadeService, private equipe: Equipe) {}

  ngOnInit(): void {
    this.carregarAtividades();
  }

  carregarAtividades() {
    this.atividadeService.pegarAtividades().subscribe({
      next: (res: AtividadeResponse[]) => {
        this.atividades = res;
        console.log('Atividades carregadas:', this.atividades);
      },
      error: (err) => {
        console.error('Erro ao carregar atividades:', err);
      }
    });
  }

  abrirModal(atividade: AtividadeResponse) {
    this.atividadeSelecionada = atividade;
    this.mostrarModal = true;
  }

  fecharModal() {
    this.mostrarModal = false;
    this.novoFuncionario = { nome: '', fotos: [] };
    this.funcionarios = [];
  }

  adicionarFotos(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      const novasFotos = Array.from(input.files);
      if (this.novoFuncionario.fotos.length + novasFotos.length > 4) {
        alert('Você pode adicionar no máximo 4 fotos por técnico.');
        return;
      }
      this.novoFuncionario.fotos.push(...novasFotos);
    }
  }

  adicionarFuncionario() {
    if (!this.novoFuncionario.nome.trim()) {
      alert('Por favor, insira o nome do técnico.');
      return;
    }

    if (this.novoFuncionario.fotos.length === 0) {
      alert('Adicione pelo menos uma foto do técnico.');
      return;
    }

    if (this.funcionarios.length >= 4) {
      alert('Você pode adicionar no máximo 4 técnicos.');
      return;
    }

    this.funcionarios.push({ ...this.novoFuncionario });
    this.novoFuncionario = { nome: '', fotos: [] };
  }

  removerFuncionario(index: number) {
    this.funcionarios.splice(index, 1);
  }


  confirmarCriacao() {
    if (this.funcionarios.length === 0) {
      alert('Adicione ao menos um funcionário antes de salvar.');
      return;
    }

    if (!this.atividadeSelecionada) {
      alert('Selecione uma atividade.');
      return;
    }

    this.loading = true;

    const nomes = this.funcionarios.map(f => f.nome);

    const todasImagens: File[] = [];
    this.funcionarios.forEach(f => todasImagens.push(...f.fotos));

    this.equipe.cadastrar(nomes, this.atividadeSelecionada.nome, todasImagens)
      .subscribe({
        next: (res) => {
          this.loading = false;

          // 🔵 AQUI A TRADUÇÃO É APLICADA
          this.resultadoIA = this.traduzirItensFaltando(res);

          this.mostrarModalResultado = true;
          console.log("RETORNO DA IA (TRADUZIDO):", this.resultadoIA);

          this.fecharModal();
        },
        error: (err) => {
          this.loading = false;
          console.error("ERRO AO CADASTRAR:", err);
          alert("Erro ao cadastrar equipe.");
        }
      });
  }
  traduzirItensFaltando(resultado: any) {
    if (!resultado || !resultado.resultados) return resultado;

    resultado.resultados = resultado.resultados.map((r: any) => {
      r.faltando = r.faltando.map((item: string) => {
        return this.traducaoEPI[item] || item; // se não existir, mantém o original
      });
      return r;
    });

    return resultado;
}
}

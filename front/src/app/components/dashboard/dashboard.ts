import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Sidebar } from '../sidebar/sidebar';
import { ChartOptions, ChartType, ChartData } from 'chart.js';
import { NgChartsModule } from 'ng2-charts'; // ✅ apenas o módulo
import { Estatistica } from '../../services/estatistica';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    Sidebar,
    NgChartsModule // ✅ o módulo já traz o BaseChartDirective
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  isBrowser: boolean;

  quantAtividades: number = 0;

  epis_conformes: number = 0;

  epis_nao_conformes: number = 0;

  // GRÁFICO 1: BARRAS
  public barChartType: ChartType = 'bar';
  public barChartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Atividades Mensais' }
    }
  };
  public barChartData: ChartData<'bar'> = {
    labels: ['Jan','Fev','Mar','Abr','Mai','Jun','Jul'],
    datasets: [
      {
        data: [65,59,80,81,56,55,40],
        label: 'Concluídas',
        backgroundColor: '#6A1B9A',
        hoverBackgroundColor: '#8E24AA'
      },
      {
        data: [28,48,40,19,86,27,90],
        label: 'Criadas',
        backgroundColor: '#2ECC71',
        hoverBackgroundColor: '#38D97D'
      }
    ]
  };

  // GRÁFICO 2: PIZZA
  public pieChartType: ChartType = 'pie';
  public pieChartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right' },
      title: { display: true, text: 'Distribuição da Equipe' }
    }
  };
  public pieChartData: ChartData<'pie'> = {
    labels: ['Desenvolvimento','Marketing','Suporte','Vendas'],
    datasets: [
      {
        data: [45,25,15,15],
        backgroundColor: ['#3498DB','#E74C3C','#F39C12','#2ECC71'],
        hoverBackgroundColor: ['#5DADE2','#C0392B','#E67E22','#27AE60']
      }
    ]
  };

  constructor(@Inject(PLATFORM_ID) private platformId: Object, private estatisticaService: Estatistica) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.contar_atividades()
    this.listar_epis_conformes()
    this.carregarPizzaAtividades()
    this.listar_epis_nao_conformes()
  }

  public contar_atividades(){
    this.estatisticaService.contar_atividade().subscribe({
      next: (res) => {
          this.quantAtividades = res.total;
      },
      error: (err) => {
          console.log(err.error)
      },
    })
  }

  public listar_epis_conformes(){
    this.estatisticaService.listar_epis_conformes().subscribe({
      next: (res) => {
        this.epis_conformes = res.total
      },
      error:(err) =>{
        console.log(err.error)
      }
    })
  }

  public listar_epis_nao_conformes(){
    this.estatisticaService.listar_epis_nao_conformes().subscribe({
      next: (res) => {
        this.epis_nao_conformes = res.total
      },
      error: (err) => {
        console.log(err.error)
      },
    })
  }

  public carregarPizzaAtividades() {
  this.estatisticaService.atividades_pizza().subscribe({
    next: (res) => {
      this.pieChartData = {
        labels: res.labels,
        datasets: [
          {
            data: res.values,
            backgroundColor: ['#3498DB','#E74C3C','#F39C12','#2ECC71'],
            hoverBackgroundColor: ['#5DADE2','#C0392B','#E67E22','#27AE60']
          }
        ]
      };
    },
    error: (err: any) => {
      console.log(err.error);
    }
  });
}

}

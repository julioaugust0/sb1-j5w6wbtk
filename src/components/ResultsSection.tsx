import { CheckCircle, Shield, MapPin, Building2, Gift, AlertCircle } from 'lucide-react';
import { BenefitResults } from '../types';
import { CTASection } from './CTASection';

interface ResultsSectionProps {
  results: BenefitResults;
  userName: string;
}

export function ResultsSection({ results, userName }: ResultsSectionProps) {
  const totalBenefits = results.federal + results.state + results.municipal + results.private;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-50 px-4 py-12">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full shadow-lg mb-4">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            {userName}, boa notícia!
          </h1>

          <p className="text-2xl md:text-3xl text-gray-700">
            Nosso detetive encontrou{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600 font-bold">
              {totalBenefits} benefícios em potencial
            </span>{' '}
            para você!
          </p>

          <p className="text-lg text-gray-600">
            Veja o resumo da sua pesquisa gratuita:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-blue-100 hover:border-blue-300 transition-all hover:shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Benefícios Federais</h3>
                <p className="text-4xl font-bold text-blue-600 mb-2">{results.federal}</p>
                <p className="text-sm text-gray-600">benefícios encontrados</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-emerald-100 hover:border-emerald-300 transition-all hover:shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Benefícios Estaduais</h3>
                <p className="text-4xl font-bold text-emerald-600 mb-2">{results.state}</p>
                <p className="text-sm text-gray-600">benefícios encontrados</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-teal-100 hover:border-teal-300 transition-all hover:shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Building2 className="w-8 h-8 text-teal-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Benefícios Municipais</h3>
                <p className="text-4xl font-bold text-teal-600 mb-2">{results.municipal}</p>
                <p className="text-sm text-gray-600">benefícios encontrados</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-purple-100 hover:border-purple-300 transition-all hover:shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Gift className="w-8 h-8 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Iniciativas Privadas/ONGs</h3>
                <p className="text-4xl font-bold text-purple-600 mb-2">{results.private}</p>
                <p className="text-sm text-gray-600">auxílios encontrados</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-3xl p-8 text-white text-center shadow-2xl">
          <p className="text-xl md:text-2xl font-semibold mb-2">
            O valor somado de todos esses benefícios pode chegar a
          </p>
          <p className="text-5xl md:text-6xl font-bold mb-2">
            R$ {results.totalValue.toLocaleString('pt-BR')}
          </p>
          <p className="text-lg opacity-90">
            por ano em auxílios diretos, descontos e serviços
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-red-200">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Você está aproveitando apenas 7% dos seus direitos
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                  <span>Benefícios acessados</span>
                  <span className="font-semibold">7%</span>
                </div>
                <div className="w-full bg-gray-200 h-6 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-end pr-2"
                    style={{ width: '7%' }}
                  >
                    <span className="text-xs font-bold text-white">7%</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-3">
                  A maioria das pessoas deixa de receber <span className="font-bold text-red-600">93% dos benefícios</span> que tem direito por falta de informação!
                </p>
              </div>
            </div>
          </div>
        </div>

        <CTASection totalBenefits={totalBenefits} />

        <div className="text-center text-gray-500 text-sm">
          <p>🔒 Suas informações estão protegidas e não serão compartilhadas</p>
        </div>
      </div>
    </div>
  );
}

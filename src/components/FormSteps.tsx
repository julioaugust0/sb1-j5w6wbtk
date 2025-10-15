import { useState } from 'react';
import { ChevronRight, User, Mail, MapPin, DollarSign, Users, Heart, Briefcase } from 'lucide-react';
import { UserData } from '../types';

interface FormStepsProps {
  onComplete: (data: UserData) => void;
  currentProgress: number;
}

export function FormSteps({ onComplete, currentProgress }: FormStepsProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserData>>({
    hasChildren: false,
    isPregnant: false,
    isSenior: false,
    hasPCD: false,
  });

  const totalSteps = 6;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(formData as UserData);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.name && formData.name.trim().length > 0;
      case 2:
        return formData.contact && formData.contact.trim().length > 0;
      case 3:
        return formData.state && formData.city && formData.city.trim().length > 0;
      case 4:
        return formData.monthlyIncome !== undefined && formData.householdSize !== undefined;
      case 5:
        return true;
      case 6:
        return formData.employmentStatus && formData.hasCadUnico;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 space-y-8">
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-3 text-blue-600">
                <User className="w-8 h-8" />
                <h2 className="text-3xl font-bold text-gray-900">Para começar...</h2>
              </div>

              <p className="text-xl text-gray-700">Como podemos te chamar?</p>

              <input
                type="text"
                placeholder="Digite seu primeiro nome"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                autoFocus
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-2">
                Prazer, {formData.name}! 👋
              </div>

              <div className="flex items-center gap-3 text-emerald-600">
                <Mail className="w-8 h-8" />
                <h2 className="text-3xl font-bold text-gray-900">Vamos manter contato</h2>
              </div>

              <p className="text-xl text-gray-700">
                Qual é o seu melhor e-mail ou WhatsApp?
              </p>

              <p className="text-sm text-gray-500">
                Usaremos para te enviar um resumo da sua pesquisa
              </p>

              <input
                type="text"
                placeholder="email@exemplo.com ou (11) 98765-4321"
                value={formData.contact || ''}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                autoFocus
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-2">
                Certo! Agora, a informação mais importante... 🔍
              </div>

              <div className="flex items-center gap-3 text-teal-600">
                <MapPin className="w-8 h-8" />
                <h2 className="text-3xl font-bold text-gray-900">Sua localização</h2>
              </div>

              <p className="text-xl text-gray-700">
                Qual seu estado e cidade?
              </p>

              <p className="text-sm text-gray-500">
                Nosso detetive precisa dessa informação para encontrar os benefícios disponíveis na sua região.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Estado</label>
                  <select
                    value={formData.state || ''}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
                    autoFocus
                  >
                    <option value="">Selecione seu estado</option>
                    <option value="AC">Acre</option>
                    <option value="AL">Alagoas</option>
                    <option value="AP">Amapá</option>
                    <option value="AM">Amazonas</option>
                    <option value="BA">Bahia</option>
                    <option value="CE">Ceará</option>
                    <option value="DF">Distrito Federal</option>
                    <option value="ES">Espírito Santo</option>
                    <option value="GO">Goiás</option>
                    <option value="MA">Maranhão</option>
                    <option value="MT">Mato Grosso</option>
                    <option value="MS">Mato Grosso do Sul</option>
                    <option value="MG">Minas Gerais</option>
                    <option value="PA">Pará</option>
                    <option value="PB">Paraíba</option>
                    <option value="PR">Paraná</option>
                    <option value="PE">Pernambuco</option>
                    <option value="PI">Piauí</option>
                    <option value="RJ">Rio de Janeiro</option>
                    <option value="RN">Rio Grande do Norte</option>
                    <option value="RS">Rio Grande do Sul</option>
                    <option value="RO">Rondônia</option>
                    <option value="RR">Roraima</option>
                    <option value="SC">Santa Catarina</option>
                    <option value="SP">São Paulo</option>
                    <option value="SE">Sergipe</option>
                    <option value="TO">Tocantins</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cidade</label>
                  <input
                    type="text"
                    placeholder="Digite sua cidade"
                    value={formData.city || ''}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <p className="text-xs text-gray-400">
                🔒 Suas informações estão seguras conosco.
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="inline-block px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-2">
                Perfeito. Suas informações estão seguras conosco. 🔒
              </div>

              <div className="flex items-center gap-3 text-blue-600">
                <DollarSign className="w-8 h-8" />
                <h2 className="text-3xl font-bold text-gray-900">Renda familiar</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-lg text-gray-700 mb-2">
                    Qual é a renda mensal total da sua família?
                  </label>
                  <p className="text-sm text-gray-500 mb-3">
                    Somando o salário de todos que moram na casa
                  </p>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { value: 250, label: 'R$ 0 - R$ 500', range: '0-500' },
                      { value: 1000, label: 'R$ 500 - R$ 1.500', range: '500-1500' },
                      { value: 2000, label: 'R$ 1.500 - R$ 2.500', range: '1500-2500' },
                      { value: 3000, label: 'Acima de R$ 2.500', range: '2500+' },
                    ].map((option) => (
                      <button
                        key={option.range}
                        onClick={() => setFormData({ ...formData, monthlyIncome: option.value })}
                        className={`p-4 text-left border-2 rounded-xl transition-all ${
                          formData.monthlyIncome === option.value
                            ? 'border-blue-500 bg-blue-50 font-semibold'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-lg text-gray-700 mb-2 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Quantas pessoas moram na sua casa?
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 1, label: '1 - 2' },
                      { value: 3, label: '2 - 4' },
                      { value: 5, label: '+4' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setFormData({ ...formData, householdSize: option.value })}
                        className={`p-4 text-center border-2 rounded-xl transition-all ${
                          formData.householdSize === option.value
                            ? 'border-emerald-500 bg-emerald-50 font-semibold'
                            : 'border-gray-200 hover:border-emerald-300'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-2">
                Estamos quase lá! Esses detalhes nos ajudam a encontrar benefícios específicos. ✨
              </div>

              <div className="flex items-center gap-3 text-emerald-600">
                <Heart className="w-8 h-8" />
                <h2 className="text-3xl font-bold text-gray-900">Composição familiar</h2>
              </div>

              <p className="text-lg text-gray-700">
                Marque todas as opções que se aplicam à sua família:
              </p>

              <div className="space-y-3">
                {[
                  { key: 'hasChildren', label: 'Tenho filhos menores de 18 anos', icon: '👶' },
                  { key: 'isPregnant', label: 'Sou gestante', icon: '🤰' },
                  { key: 'isSenior', label: 'Tenho mais de 60 anos', icon: '👴' },
                  { key: 'hasPCD', label: 'Alguém na minha casa é Pessoa com Deficiência (PCD)', icon: '♿' },
                ].map((option) => (
                  <label
                    key={option.key}
                    className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-emerald-500 cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={formData[option.key as keyof UserData] as boolean}
                      onChange={(e) => setFormData({ ...formData, [option.key]: e.target.checked })}
                      className="w-6 h-6 text-emerald-600 rounded focus:ring-emerald-500"
                    />
                    <span className="text-2xl">{option.icon}</span>
                    <span className="text-lg text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-2">
                Última etapa! 🎯
              </div>

              <div className="flex items-center gap-3 text-blue-600">
                <Briefcase className="w-8 h-8" />
                <h2 className="text-3xl font-bold text-gray-900">Situação atual</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-lg text-gray-700 mb-3">
                    Qual sua situação principal hoje?
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      { value: 'desempregado', label: 'Desempregado(a)' },
                      { value: 'autonomo', label: 'Autônomo(a)/MEI' },
                      { value: 'clt', label: 'Trabalhador(a) com carteira' },
                      { value: 'aposentado', label: 'Aposentado(a)' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setFormData({ ...formData, employmentStatus: option.value })}
                        className={`p-4 text-left border-2 rounded-xl transition-all ${
                          formData.employmentStatus === option.value
                            ? 'border-blue-500 bg-blue-50 font-semibold'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-lg text-gray-700 mb-3">
                    Você já possui Cadastro Único (CadÚnico)?
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'sim', label: 'Sim' },
                      { value: 'nao', label: 'Não' },
                      { value: 'nao-sei', label: 'Não sei' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setFormData({ ...formData, hasCadUnico: option.value })}
                        className={`p-4 text-center border-2 rounded-xl transition-all ${
                          formData.hasCadUnico === option.value
                            ? 'border-emerald-500 bg-emerald-50 font-semibold'
                            : 'border-gray-200 hover:border-emerald-300'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all ${
              canProceed()
                ? 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white hover:shadow-xl transform hover:scale-105'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {step === totalSteps ? 'VER MEU RESULTADO AGORA' : 'Avançar'}
            <ChevronRight className="w-5 h-5" />
          </button>

          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="w-full text-gray-500 hover:text-gray-700 text-sm"
            >
              ← Voltar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}


import type { Agent, Testimonial, BlogPost } from './types';

export const AGENTS: Agent[] = [
  { id: 1, name: 'Carlos Ferreira', role: 'CEO & Fundador', imageUrl: 'https://picsum.photos/seed/agent1/400/400' },
  { id: 2, name: 'Ana Carolina', role: 'Diretora de Vendas', imageUrl: 'https://picsum.photos/seed/agent2/400/400' },
  { id: 3, name: 'Ricardo Mendes', role: 'Corretor Especialista', imageUrl: 'https://picsum.photos/seed/agent3/400/400' },
  { id: 4, name: 'Juliana Paes', role: 'Corretora de Locação', imageUrl: 'https://picsum.photos/seed/agent4/400/400' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'Família Souza', location: 'São Paulo, SP', text: 'A Imobiliária Prime nos ajudou a encontrar nosso lar. O processo foi transparente e a equipe muito atenciosa. Recomendamos a todos!', imageUrl: 'https://picsum.photos/seed/user1/100/100' },
  { id: 2, name: 'Marcos Andrade', location: 'Florianópolis, SC', text: 'Excelente serviço! Vendi meu apartamento muito mais rápido do que esperava e por um ótimo preço. Profissionalismo nota 10.', imageUrl: 'https://picsum.photos/seed/user2/100/100' },
  { id: 3, name: 'Beatriz Costa', location: 'Rio de Janeiro, RJ', text: 'Aluguei meu primeiro apartamento com eles e fui muito bem assessorada. Tiraram todas as minhas dúvidas e me deram total segurança.', imageUrl: 'https://picsum.photos/seed/user3/100/100' },
];

export const BLOG_POSTS: BlogPost[] = [
    {
        id: 1,
        title: '5 Dicas para Valorizar seu Imóvel Antes de Vender',
        author: 'Rodrigo Massignan',
        date: '15 de Julho, 2025',
        summary: 'Pequenas reformas e uma boa apresentação podem fazer uma grande diferença no valor de venda do seu imóvel. Confira nossas dicas para garantir o melhor negócio.',
        content: 'Vender um imóvel é um grande passo e, para garantir o melhor retorno financeiro, é fundamental que ele esteja em sua melhor forma. A primeira impressão é a que fica, e isso vale tanto para as visitas presenciais quanto para as fotos do anúncio. \n\n1. **Pintura Nova:** Uma camada de tinta fresca, especialmente em cores neutras, pode transformar um ambiente, fazendo-o parecer mais limpo, claro e espaçoso. \n\n2. **Pequenos Reparos:** Conserte vazamentos, troque lâmpadas queimadas, arrume maçanetas soltas. Esses detalhes demonstram cuidado e evitam que o comprador use pequenos defeitos para negociar o preço. \n\n3. **Organização e Limpeza Profunda:** Um imóvel limpo e organizado parece maior e mais acolhedor. Invista em uma faxina caprichada e livre-se da desordem. \n\n4. **Home Staging:** A técnica de preparar o imóvel para a venda pode acelerar o processo. Use móveis e decoração para destacar os pontos fortes e ajudar o comprador a se imaginar vivendo ali. \n\n5. **Jardinagem e Fachada:** A área externa é o cartão de visitas. Um jardim bem cuidado e uma fachada limpa causam uma ótima primeira impressão. Seguindo estas dicas, você aumenta significativamente as chances de uma venda rápida e lucrativa.',
        imageUrl: 'https://storage.googleapis.com/assets-site-maxxtech/corretor/dicas.png',
    },
    {
        id: 2,
        title: 'Documentação Imobiliária: O que você precisa saber',
        author: 'Rodrigo Massignan',
        date: '02 de Julho, 2025',
        summary: 'Comprar ou vender um imóvel envolve uma série de documentos. Entenda quais são os principais e evite dores de cabeça durante o processo.',
        content: 'A burocracia na compra e venda de imóveis pode parecer assustadora, mas estar bem informado é o segredo para um processo tranquilo. Tanto o comprador quanto o vendedor precisam apresentar uma série de documentos para garantir a segurança jurídica da transação. \n\n**Para o Vendedor:** \n- Documentos pessoais (RG, CPF). \n- Certidão de estado civil. \n- Matrícula atualizada do imóvel. \n- Certidão de quitação de tributos imobiliários. \n- Certidões negativas de débitos. \n\n**Para o Comprador:** \n- Documentos pessoais (RG, CPF). \n- Comprovante de renda e estado civil. \n\nÉ crucial que toda a documentação seja verificada por um profissional qualificado para evitar surpresas desagradáveis, como dívidas antigas ou pendências judiciais ligadas ao imóvel ou ao vendedor. Na Imobiliária Prime, oferecemos assessoria completa para garantir que todo o processo ocorra com máxima segurança e transparência.',
        imageUrl: 'https://storage.googleapis.com/assets-site-maxxtech/corretor/documentacao.png',
    },
    {
        id: 3,
        title: 'Investimento em Imóveis: Aluguel ou Compra?',
        author: 'Rodrigo Massignan',
        date: '20 de Junho, 2025',
        summary: 'Uma dúvida comum para quem busca investir no mercado imobiliário. Analisamos os prós e contras de comprar para alugar versus investir em fundos imobiliários.',
        content: 'O mercado imobiliário é tradicionalmente visto como um investimento seguro e rentável. No entanto, a forma de investir pode variar. A compra de um imóvel físico para alugar oferece a valorização do bem a longo prazo e a renda mensal do aluguel. Por outro lado, exige um alto investimento inicial e lida com questões como vacância e manutenção. \n\nJá os Fundos de Investimento Imobiliário (FIIs) permitem investir em grandes empreendimentos com um capital menor, oferecem liquidez e isenção de imposto de renda sobre os rendimentos para pessoas físicas. A escolha ideal depende do seu perfil de investidor, capital disponível e objetivos. Consulte um de nossos especialistas para uma análise personalizada.',
        imageUrl: 'https://storage.googleapis.com/assets-site-maxxtech/corretor/investimentos.png',
    },
];
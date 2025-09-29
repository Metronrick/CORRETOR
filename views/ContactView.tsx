import React from 'react';

const ContactView: React.FC = () => {
  return (
    <div>
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Entre em Contato</h1>
        <p className="mt-2 text-lg">Estamos ansiosos para ouvir você. Envie sua mensagem!</p>
      </div>
      
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-primary mb-6">Envie uma Mensagem</h2>
              <form>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700">Nome</label>
                    <input type="text" id="contact-name" className="mt-1 block w-full pl-3 py-2 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700">E-mail</label>
                    <input type="email" id="contact-email" className="mt-1 block w-full pl-3 py-2 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                  </div>
                </div>
                <div className="mb-6">
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-700">Assunto</label>
                  <input type="text" id="contact-subject" className="mt-1 block w-full pl-3 py-2 border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"/>
                </div>
                <div className="mb-6">
                  <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700">Mensagem</label>
                  <textarea id="contact-message" rows={5} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-secondary focus:border-secondary"></textarea>
                </div>
                <div>
                  <button type="submit" className="w-full py-3 px-6 border border-transparent rounded-md shadow-sm text-white bg-accent hover:bg-orange-600 font-bold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent">
                    Enviar
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-bold text-primary mb-4">Nossas Informações</h3>
                  <ul className="space-y-4 text-gray-600">
                    <li className="flex items-start">
                      <i className="fas fa-map-marker-alt mt-1 mr-4 text-accent fa-lg"></i>
                      <div>
                          <span className="font-semibold">Endereço:</span><br/>
                          Rua José Perroni, 47<br/>Bairro Nelson Wolk - Monte Mor
                      </div>
                    </li>
                     <li className="flex items-center">
                      <i className="fas fa-phone-alt mr-4 text-accent fa-lg"></i>
                      <div>
                          <span className="font-semibold">Telefone:</span><br/>
                          (19) 99104-0138
                      </div>
                    </li>
                    <li className="flex items-center">
                      <i className="fas fa-envelope mr-4 text-accent fa-lg"></i>
                      <div>
                          <span className="font-semibold">E-mail:</span><br/>
                           contato@corretorrodrigomassignan.com.br
                      </div>
                    </li>
                  </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Map */}
      <div>
        <div className="bg-gray-300 h-96 w-full flex items-center justify-center text-gray-500">
            <p>Simulação do Google Maps com a localização do escritório</p>
            {/* Real map embed code */}
            {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.145909333554!2d-46.65651428502264!3d-23.56309938468138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1626896263836!5m2!1spt-BR!2sbr" width="100%" height="100%" style={{border:0}} allowFullScreen={true} loading="lazy"></iframe> */}
        </div>
      </div>
    </div>
  );
};

export default ContactView;
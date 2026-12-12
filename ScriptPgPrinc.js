document.addEventListener("DOMContentLoaded", async function () {
	const painelLogin = document.getElementById("login");
	const cadastro = document.getElementById("pagCadastro");
	const pnlCadatsro = document.getElementById("pnlCadatsro");
	const btnMenu = document.getElementById("menu");
	const menuLateral = document.getElementById("mnLat");
	const campoNomeDaCasa = document.getElementById("nomeCasa");
	const botaoAdicionarCasa = document.getElementById("addCasa");
	const statusDaCasa = document.getElementById("casaStatus");
	const listaCasas = document.getElementById("casasDisponiveis");
	const listaCasasPi = document.getElementById("casasDisponiveisPi");
	const seletorCasaConvite = document.getElementById("casaConvite");
	const botaoGerarConvite = document.getElementById("gerarConvite");
	const statusConvite = document.getElementById("conviteStatus");
	const campoCodigoConvite = document.getElementById("codigoConvite");
	const botaoAceitarConvite = document.getElementById("aceitarConvite");
	const statusAceitarConvite = document.getElementById("conviteAceiteStatus");
	const elogin = document.getElementById("elogin");
	const filtrar = document.getElementById("filtrar");
	const yy = document.getElementById("yy");
	const xx = document.getElementById("xx");
	const minhaCasa = document.getElementById("minhaCasa");
	const botaoCopiar = document.getElementById("copiarConvite");
	let codigoGerado = "";



	async function carregarSelectCasa() {
		const select = document.getElementById("selCasa");
		select.innerHTML = '<option value="">Selecione uma casa</option>';

		const { data: registros, error } = await banco
			.from("Casas")
			.select("id, casa")

		if (error) {
			console.error("Erro ao carregar registros:", error);
			return;
		}

		for (const registro of registros) {
			const option = document.createElement("option");
			option.value = registro.id;
			option.textContent =
				`${registro.casa}`;
			select.appendChild(option);
			console.log(registro)
		}

	}
	carregarSelectCasa();
	const selectCasa = document.getElementById("selCasa");
	const selectDia = document.getElementById("dia");
	filtrar.addEventListener("click", function () {
		console.log(selectDia.value)
		mostrarRegistros(selectCasa.value, selectDia.value);
	});

	async function carregarCasasDisponiveis() {

		const { data: casas, error } = await banco
			.from("Casas")
			.select("id, casa")
			.order("id", { ascending: true });
		if (error) {
			console.error("Erro ao carregar casas:", error);
			statusDaCasa.textContent = "Não foi possível carregar as casas.";
			return;
		}

		seletorCasaConvite.replaceChildren();

		const opcaoPadrao = document.createElement("option");
		opcaoPadrao.value = "";
		opcaoPadrao.textContent = "Selecione uma casa";
		seletorCasaConvite.appendChild(opcaoPadrao);

		for (const casa of casas) {
			const opcao = document.createElement("option");
			opcao.value = casa.id;
			opcao.textContent = casa.casa;
			seletorCasaConvite.appendChild(opcao);
		}

		if (casas.length === 0) {
			statusDaCasa.textContent = "Nenhuma casa disponível para esta conta.";
			listaCasas.textContent = "";
			listaCasasPi.textContent = "";
			return;
		}

		statusDaCasa.textContent = "";
		listaCasas.innerHTML = `Casas disponíveis para ${user.textContent}: <br> ` + casas.map(casa => casa.casa).join(",<br>");
		listaCasasPi.innerHTML = `Casas disponíveis para ${user.textContent}: <br> ` + casas.map(casa => casa.casa).join(",<br>");

	}
		document.getElementById("yy").addEventListener("click", function () {
			document.getElementById('pnlCasa').classList.remove('show')
			document.getElementById('pnlCodigoPisc').classList.remove('show')
			document.getElementById('pnlCodigoProp').classList.remove('show')
			menuLateral.classList.remove('mostrar')
			document.getElementById('pnlCodigoPisc').classList.remove('show')
			document.getElementById("pnlMinhaCasa").classList.remove('show');
		});
	document.getElementById('xxPi').addEventListener('click', function () {
		document.getElementById('pnlCodigoPisc').classList.add('show')
		document.getElementById('pnlCasa').classList.remove('show')
		document.getElementById('pnlCodigoProp').classList.remove('show')
		document.getElementById("pnlMinhaCasa").classList.remove('show');
		menuLateral.classList.remove('mostrar')
	})
	document.getElementById("add").addEventListener('click', function () {
		console.log('TESTE')
		document.getElementById("pnlCasa").classList.add('show');
		document.getElementById("pnlCodigoProp").classList.remove('show');
		document.getElementById('pnlCodigoPisc').classList.remove('show')
		document.getElementById("pnlMinhaCasa").classList.remove('show');
		menuLateral.classList.remove('mostrar')
	});
	xx.addEventListener('click', function () {
		document.getElementById('pnlCodigoProp').classList.add('show')
		document.getElementById('pnlCasa').classList.remove('show')
		document.getElementById("pnlMinhaCasa").classList.remove('show');
		menuLateral.classList.remove('mostrar')
		document.getElementById('pnlCodigoPisc').classList.remove('show')
	})
	minhaCasa.addEventListener('click', function () {
		document.getElementById('pnlMinhaCasa').classList.add('show')
		document.getElementById("pnlCodigoProp").classList.remove('show');
		document.getElementById('pnlCasa').classList.remove('show')
		menuLateral.classList.remove('mostrar')
		document.getElementById('pnlCodigoPisc').classList.remove('show')
	})
	const pgPrinc = document.getElementById("pgPrinc");
	btnMenu.addEventListener('click', async function () {
		menuLateral.classList.toggle('mostrar')
		const proprietario = document.getElementById("prop")
		proprietario.classList.add('show')
	})


const blocoDados = document.getElementById('hidden');
const soCliente  = document.querySelectorAll('.soCliente');
const tipoImovel = document.getElementById('tipoImovel');

function mostrarPara(cliente) {
  blocoDados.style.display = 'flex';                       // aparece nos dois casos
  soCliente.forEach(el => el.style.display = cliente ? 'flex' : 'none');
  tipoImovel.style.display = cliente ? 'flex' : 'none';
}
const select = document.getElementById("selMinha");
const botaoConsulta = document.getElementById('consultar')
	async function carregarSelectConsulta() {
		
		select.innerHTML = '<option value="">Selecione uma casa</option>';

		const { data: registros, error } = await banco
			.from("Casas")
			.select("id, casa")

		if (error) {
			console.error("Erro ao carregar registros:", error);
			return;
		}

		for (const registro of registros) {
			const option = document.createElement("option");
			option.value = registro.id;
			option.textContent =
				`${registro.casa}`;
			select.appendChild(option);
			console.log(registro)
		}

	}
	
	let painelDados = document.getElementById('consultaStatus')
	botaoConsulta.addEventListener("click", async function () {
		painelDados.innerHTML = "";
		const idCasa = select.value;

		if (!idCasa) {
			painelDados.innerHTML = "Selecione uma casa.";
			return;
		}

		painelDados.innerHTML = "Puxando dados...";

			const { data: dados, error } = await banco
				.from("Piscinas")
				.select("*")
				.eq("casa_id", idCasa)
				.maybeSingle()
			console.log(dados)
			if (error) {
				painelDados.textContent = `Erro ao consultar casa, ${error}`;
				return
			}
			else if  (!dados)  {
				painelDados.textContent = `Sem registros`;
				return
			}
			else {
				const { data: casas} = await banco
					.from("Casas")
					.select("*")
					.eq("id", idCasa)
					.maybeSingle()

				const { data: perfis} = await banco
					.from("Perfis")
					.select("nome")
					.eq("auth_id", casas.proprietario)
					.maybeSingle()
				
				let tipoCasa = casas.tipo_imovel
				let tipoRev = dados.revestimento
				let aque = dados.aquecida
				let ilum = dados.iluminacao
				let casc = dados.cascata
				let localPisc = dados.local

				if (localPisc == "ext") {
					localPisc = "Exterior"
				}
				else if ( localPisc == "cob") {
					localPisc = "Coberta"
				}

				if (tipoCasa == "res") {
					tipoCasa = "Residência"
				}
				else if ( tipoCasa == "con") {
					tipoCasa = "Condomínio"
				}
				else if ( tipoCasa == "com") {
					tipoCasa = "Comercial"
				}
				else if ( tipoCasa == "cha") {
					tipoCasa = "Chácara"
				}

				if (tipoRev == "vin") {
					tipoRev = "Vinil"
				}
				else if ( tipoRev == "fib") {
					tipoRev = "Fibra"
				}
				else if ( tipoRev == "azu") {
					tipoCasa = "Azulejo"
				}
				else if ( tipoRev == "pas") {
					tipoCasa = "Pastilha"
				}

				if (aque === true) {
					aque = "Sim"
				}
				else if ( aque === false) {
					aque = "Não"
				}

				if (ilum === true) {
					ilum = "Sim"
				}
				else if ( ilum === false) {
					ilum = "Não"
				}

				if (casc === true) {
					casc = "Sim"
				}
				else if ( casc === false) {
					casc = "Não"
				}

				if (!casas.responsavel_nome) {
					painelDados.innerHTML = `
				<fieldset class="id">	
				<p>
						<strong>Nome da casa: ${casas.casa}</strong><br>
						Criado por: ${perfis?.nome}<br>
						Tipo de imóvel: ${tipoCasa || "Não informado"}<br>
						Imóvel para mim<br>
						<br>
						<strong>Dados:</strong><br>
						Revestimento: ${tipoRev}<br>
						Local: ${localPisc || "Não informado"}<br>
						Comprimeto: ${`${dados.comprimento} metros`}<br>
						Largura: ${`${dados.largura} metros`}<br>
						Profundidade: ${`${dados.profundidade} metros`}<br>
						Volume: ${`${dados.volume} metros cúbicos`}<br>
						Tratamento: ${dados.tipo || "Não informado"}<br>
						Filtro/Bomba: ${dados.filtro || "Não informado"}<br>
						Aquecida?: ${aque || "Não informado"}<br>
						Iluminação?: ${ilum|| "Não informado"}<br>
						Cascata?: ${casc || "Não informado"}<br>
					</p>
				</fieldset>
				`;
				}
				else {
				painelDados.innerHTML = `
				<fieldset class="id">	
				<p>
						<strong>Nome da casa: ${casas.casa}</strong><br>
						Criado por: ${perfis?.nome}<br>
						Tipo de imóvel: ${tipoCasa || "Não informado"}<br>
						Imóvel para cliente<br>
						<br>
						<strong>Localização:</strong><br>
						CEP: ${casas.CEP}<br>
						Rua: ${casas.rua}<br>
						Numero: ${casas.numero}<br>
						Complemento: ${casas.complemento || "Não informado"}<br>
						Bairro: ${casas.bairro}<br>
						Cidade: ${casas.cidade}<br>
						Estado: ${casas.estado}<br>
						Instruções: ${casas.instrucoes_de_acesso || "Não informado"}<br>
						<br>
						<strong>Responsável:</strong><br>
						Nome: ${casas.responsavel_nome}<br>
						Telefone: ${casas.responsavel_telefone}<br>
						Email: ${casas.responsavel_email || "Não informado"}<br>
						<br>
						<strong>Dados:</strong><br>
						Revestimento: ${tipoRev}<br>
						Local: ${localPisc || "Não informado"}<br>
						Comprimeto: ${`${dados.comprimento} metros`}<br>
						Largura: ${`${dados.largura} metros`}<br>
						Profundidade: ${`${dados.profundidade} metros`}<br>
						Volume: ${`${dados.volume} metros cúbicos`}<br>
						Tratamento: ${dados.tipo || "Não informado"}<br>
						Filtro/Bomba: ${dados.filtro || "Não informado"}<br>
						Aquecida?: ${aque || "Não informado"}<br>
						Iluminação?: ${ilum || "Não informado"}<br>
						Cascata?: ${casc || "Não informado"}<br>
						Manutenção: ${`${dados.manutencao} dia(s) na semana` || "Não informado"}<br>
						Observações: ${dados.obs || "Não informado"}<br>
					</p>
				</fieldset>
				`;
			}
		}
	
	});
	carregarSelectConsulta()

document.getElementById('cli').addEventListener('change', () => mostrarPara(true));
document.getElementById('mim').addEventListener('change', () => mostrarPara(false));

	const btn = document.getElementById('addCasa');
	const val = id => document.getElementById(id).value.trim();

	// 1) Volume automático: compr × larg × prof × 1000 litros
	function calcularVolume() {
	  const n = id => parseFloat(val(id).replace(',', '.'));   // aceita "8,5"
	  const c = n('compr'), l = n('larg'), p = n('prof');
	  if (c > 0 && l > 0 && p > 0) {
	    document.getElementById('vol').value = Math.round(c * l * p * 1000);
	  }
	}

	// 2) Libera ou trava o botão conforme a escolha
	function validar() {
	  const paraCliente = document.getElementById('cli').checked;
	  const paraMim = document.getElementById('mim').checked;

	  const destinoOk = document.querySelector('input[name="destino"]:checked');

	  // Se não escolheu nem "Cliente" nem "Para mim", o botão continua desativado
	  if (!destinoOk) {
	    btn.disabled = true;
	    return;
	  }

	  let textosOk = false;

	  if (paraMim) {
	    // Para mim: exige APENAS o nome da casa (ignora revestimento e o resto)
	    const obrigatorios = ['nomeCasa', 'vol'];
		const camposPreenchidos = obrigatorios.every(id => val(id) !== '');
		textosOk = camposPreenchidos;
	  } else if (paraCliente) {
	    // Para cliente: exige nome da casa, revestimento e todos os obrigatórios com asterisco
	    const obrigatorios = ['nomeCasa', 'vol', 'cep', 'rua', 'num', 'bar', 'city', 'est', 'nomeRes', 'tel'];
	    const camposPreenchidos = obrigatorios.every(id => val(id) !== '');
	    const revestOk = document.querySelector('input[name="revestimento"]:checked');
	    
	    textosOk = camposPreenchidos && revestOk;
	  }

	  btn.disabled = !textosOk;
	}

	// 3) Um handler para tudo
	function aoMudar(e) {
	  if (['compr', 'larg', 'prof'].includes(e.target.id)) {
	    calcularVolume();       // só recalcula se mexeu nas medidas
	  }
	  validar();
	}

	const pagina = document.querySelector('.pag');
	pagina.addEventListener('input', aoMudar);
	pagina.addEventListener('change', aoMudar);
	pagina.addEventListener('keyup', aoMudar);
	pagina.addEventListener('focusout', aoMudar); 

	validar();   // estado inicial: botão já começa desabilitado

	// 4) As variáveis só são lidas na hora de criar
	btn.addEventListener('click', async function() {

		const valOuNull = id => val(id) || null;

const { data, error: erroUsuario } = await banco.auth.getUser();
if (erroUsuario || !data.user) {
	console.error("Erro ao identificar a conta:", erroUsuario);
	return;
}




const { data: casa, error: erroInsercao } = await banco
	.from("Casas")
	.insert({
		casa: val('nomeCasa'),
		proprietario: data.user.id,
		CEP: valOuNull('cep'),
		rua: valOuNull('rua'),
		numero: valOuNull('num'),
		complemento: valOuNull('comp'),
		bairro: valOuNull('bar'),
		cidade: valOuNull('city'),
		estado: val('est').toUpperCase() || null,
		instrucoes_de_acesso: valOuNull('inst'),
		tipo_imovel: document.querySelector('input[name="imovel"]:checked')?.value ?? null,
		responsavel_nome: valOuNull('nomeRes'),
		responsavel_telefone: valOuNull('tel'),
		responsavel_email: valOuNull('mail'),
	})
	.select('id')
	.single();

	
if (erroInsercao) {
	console.error("Erro ao criar a casa:", erroInsercao);
	return;
}

const num = id => val(id) === "" ? null : Number(val(id).replace(",", "."));
const radio = nome => document.querySelector(`input[name="${nome}"]:checked`)?.value ?? null;

const { error: erroPiscina } = await banco
	.from("Piscinas")
	.insert({
		casa_id: casa.id,
		revestimento: radio("revestimento"),
		local: radio("local"),
		comprimento: num("compr"),
		largura: num("larg"),
		profundidade: num("prof"),
		volume: num("vol"),
		tipo: val("trat") || null,            // tipo de tratamento (select)
		filtro: valOuNull("filtro"),
		aquecida: document.getElementById("pisc").checked,
		iluminacao: document.getElementById("ilum").checked,
		cascata: document.getElementById("casc").checked,
		manutencao: radio("frequencia"),      // frequência das visitas
		obs: valOuNull("obs"),
	});

if (erroPiscina) {
	console.error("Erro ao salvar a piscina:", erroPiscina);
	// a casa já foi criada: remove para não ficar casa sem piscina
	await banco.from("Casas").delete().eq("id", casa.id);
	statusDaCasa.textContent = "Não foi possível salvar a piscina: " + erroPiscina.message;
	return;
}
statusDaCasa.textContent = `Casa "${val('nomeCasa')}" adicionada.`;
	campoNomeDaCasa.value = "";

	await carregarCasasDisponiveis();
	carregarSelectCasa()
	carregarSelectConsulta()
	});
	const campoCep = document.getElementById('cep');

campoCep.addEventListener('input', async () => {
  // deixa só números
  const cep = campoCep.value.replace(/\D/g, '');

  // só busca quando tem 8 dígitos
  if (cep.length !== 8) return;

  try {
    const resp = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dados = await resp.json();

    if (dados.erro) {
      alert('CEP não encontrado');
      return;
    }

    document.getElementById('rua').value  = dados.logradouro;
    document.getElementById('bar').value  = dados.bairro;
    document.getElementById('city').value = dados.localidade;
    document.getElementById('est').value  = dados.uf;

    document.getElementById('num').focus();   // pula para o número
    validar();                                // reavalia o botão
  } catch (e) {
    console.error('Erro ao buscar CEP', e);
  }
});





	botaoGerarConvite.addEventListener("click", async function () {
		const idCasa = seletorCasaConvite.value;

		if (!idCasa) {
			statusConvite.textContent = "Selecione uma casa.";
			return;
		}

		statusConvite.textContent = "Gerando convite...";

		const { data: codigo, error } = await banco.rpc("criar_convite", {
			p_id_casa: idCasa
		});

		if (error) {
			console.error("Erro ao criar convite:", error);
			statusConvite.textContent = "Não foi possível criar o convite: " + error.message;
			return;
		}

		statusConvite.textContent =
			`Convite: ${codigo} — válido por 24 horas.`;
		codigoGerado = codigo;
		botaoCopiar.hidden = false;
	});

	botaoCopiar.addEventListener("click", async function () {
    try {
        await navigator.clipboard.writeText(codigoGerado);
        botaoCopiar.textContent = "Código copiado!";
    } catch (e) {
        console.error("Erro ao copiar:", e);
        botaoCopiar.textContent = "Não foi possível copiar";
    }
    setTimeout(() => { botaoCopiar.textContent = "Copiar código"; }, 2000);
	});
	
	botaoAceitarConvite.addEventListener("click", async function () {
		const codigo = campoCodigoConvite.value.trim();

		if (!codigo) {
			statusAceitarConvite.textContent = "Digite o código do convite.";
			return;
		}

		statusAceitarConvite.textContent = "Verificando convite...";

		const { data: mensagem, error } = await banco.rpc("aceitar_convite", {
			p_codigo: codigo
		});

		if (error) {
			console.error("Erro ao aceitar convite:", error);
			statusAceitarConvite.textContent =
				"Não foi possível aceitar o convite: " + error.message;
			return;
		}

		statusAceitarConvite.textContent = mensagem;
		campoCodigoConvite.value = "";

		await carregarCasasDisponiveis();
	});

	async function garantirPerfil(conta, tipoSelecionado = null) {
		const nomePerfil =
			conta.user_metadata?.nome ||
			conta.email?.split("@")[0] ||
			"";


		if (!conta.user_metadata?.tipodeperfil) {
			const { error } = await banco.auth.updateUser({
				data: {
					nome: nomePerfil,
				}
			});

		}

		const { data: perfil, error: erroBusca } = await banco
			.from("Perfis")
			.select("auth_id")
			.eq("auth_id", conta.id)
			.maybeSingle();

		if (erroBusca) {
			return "Não foi possível verificar o perfil: " + erroBusca.message;
		}

		if (!perfil) {
			const { error: erroInsercao } = await banco
				.from("Perfis")
				.insert({
					auth_id: conta.id,
					nome: nomePerfil,
				});

			if (erroInsercao) {
				return "Não foi possível salvar o perfil: " + erroInsercao.message;
			}
		}

		return null;
	}
		document.getElementById("sair").addEventListener("click", async function () {
			const { error } = await banco.auth.signOut();

			if (error) {
				console.error("Erro ao deslogar:", error);
				return;
			}

			localStorage.removeItem("loginEfetuado");
			location.reload();
		});

	let loginRealizado = "";
	let user = document.getElementById("user");
	let account = document.getElementById("account");
	account.textContent = "Visitante"
	let initials = document.getElementById("initials");
	initials.textContent = "VI"
	user.textContent = "";
	
	banco.auth.onAuthStateChange(function (evento) {
	if (evento === "PASSWORD_RECOVERY") {
		document.getElementById("pnlNovaSenha").classList.add("show");
	}
});
document.getElementById("esqueciSenha").addEventListener("click", async function () {
	const email = document.getElementById("inputCad").value.trim();
	const painel = document.getElementById("loginSit");

	if (!email) {
		painel.textContent = "Digite seu e-mail acima para receber o link.";
		return;
	}

	const { error } = await banco.auth.resetPasswordForEmail(email, {
		redirectTo: "https://guilhermecollisoares10-web.github.io/Controle-de-piscina/P%C3%A1gina_Principal.html"
	});

	painel.textContent = error
		? "Não foi possível enviar: " + error.message
		: "Se o e-mail estiver cadastrado, você receberá um link para redefinir a senha.";
});

document.getElementById("salvarNovaSenha").addEventListener("click", async function () {
	const nova = document.getElementById("novaSenha").value;
	const painel = document.getElementById("novaSenhaSit");

	if (nova.length < 6) {
		painel.textContent = "A senha precisa ter pelo menos 6 caracteres.";
		return;
	}

	const { error } = await banco.auth.updateUser({ password: nova });

	if (error) {
		painel.textContent = "Não foi possível salvar: " + error.message;
		return;
	}

	painel.textContent = "Senha alterada.";
	location.replace(location.pathname);
});
	const { data: { session }, error } = await banco.auth.getSession();

	if (error) {
		console.error("Erro ao verificar a sessão:", error);
	}

	if (session) {
		const nome =
			session.user.user_metadata?.nome ||
			session.user.email.split("@")[0];

		initials.textContent = nome.slice(0, 2).toUpperCase()
		user.textContent = nome;
		account.textContent = nome;
		localStorage.setItem("loginEfetuado", nome);

		const erroPerfil = await garantirPerfil(
			session.user,
		);

		if (erroPerfil) {
			console.error(erroPerfil);
		}
		await carregarCasasDisponiveis();

		 painelLogin.remove();
   		 pnlCadatsro.remove();
	} else {
		painelLogin.classList.add("show");
	}
	cadastro.addEventListener('click', function () {
		pnlCadatsro.classList.add('show')
		painelLogin.classList.remove("show");
	});

	elogin.addEventListener('click', function () {
		painelLogin.classList.add("show");
		pnlCadatsro.classList.remove("show");
	})


	

	

	const button = document.button;
	const body = document.body;
	const btnd = document.getElementById("btndk");
	const btnl = document.getElementById("btnlg");
	const con = document.getElementById("cont");
	//const selPesq  = document.getElementById('selPesq');
	//const btnp  = document.getElementById('pesqui');
	//const genero  = document.getElementById('selectFormal');
	//const pesquisa  = document.getElementById('pesquisa');



	async function mostrarRegistros(idCasa, dia) {
		const painel = document.getElementById("painel");
		painel.replaceChildren();

		if (!idCasa && !dia) {
			document.getElementById("inicial").hidden = false;
			document.getElementById("vazio").hidden = true;
			return;
		}

		let consulta = banco
			.from("Controle de Piscina")
			.select("*")
			.order("dia", { ascending: false });

		if (idCasa) consulta = consulta.eq("id_casa", idCasa);
		if (dia) consulta = consulta.eq("dia", dia);

		const { data: registros, error } = await consulta;

		if (error) {
			console.error("Erro ao carregar os registros:", error);
			return;
		}

		document.getElementById("inicial").hidden = true;
		document.getElementById("vazio").hidden = registros.length > 0;
		const { data: casas } = await banco.from("Casas").select("id, casa");
const nomesCasas = {};
for (const c of casas ?? []) {
	nomesCasas[c.id] = c.casa;
}
		for (const registro of registros) {
			const cartao = document.createElement("div");
			cartao.className = "jg1";

			const dia = document.createElement("div");
			dia.className = "nm1";
			dia.textContent = registro.dia;

			const link = document.createElement("a");
			link.href =
				`Controle_dia.html?dia=${encodeURIComponent(registro.dia)}`;

			const info = document.createElement("div");
			info.style.width = "20vw";
			info.style.minHeight = "11vw";
			info.style.padding = "10px";
			info.style.borderRadius = "11px";
			info.style.backgroundColor = "#e8f1f2";
			info.style.color = "black";

			const nomeCasa = document.createElement("strong");
			nomeCasa.textContent = nomesCasas[registro.id_casa] ?? "Casa";

			const medidas = document.createElement("div");
			medidas.innerHTML = `<strong>pH:</strong> ${registro.Ph ?? "—"}<br>`;

			const cloro = document.createElement("div");
			cloro.innerHTML = `<strong>Cloro livre:</strong> ${registro.clLivre ?? "—"}`;

			info.append(nomeCasa, medidas, cloro);
			link.appendChild(info);
			cartao.append(dia, link);
			painel.appendChild(cartao);
		}
	}
	const entrar = document.getElementById("entrar");
	const criarConta = document.getElementById("criarConta");
	if (entrar && criarConta) {
	entrar.addEventListener("click", async function () {
		const email = document.getElementById("inputCad").value.trim();
		const senha = document.getElementById("senhaCad").value;
		const painel = document.getElementById("loginSit");
		const { data, error } = await banco.auth.signInWithPassword({
			email,
			password: senha
		});

		if (error) {
			document.getElementById("inputCad").style.border = "3px solid red"
			document.getElementById("inputCad").style.color = "red"
			document.getElementById("senhaCad").style.border = "3px solid red"
			document.getElementById("senhaCad").style.color = "red"
			painel.textContent = "E-mail ou senha incorretos.";
			console.error(error);
			return;
		}

		const nome =
			data.user.user_metadata?.nome ||
			document.getElementById("nomeInput").value.trim() ||
			data.user.email.split("@")[0];

		const erroPerfil = await garantirPerfil(data.user);
		if (erroPerfil) {
			painel.textContent = erroPerfil;
			console.error(erroPerfil);
			return;
		}

		localStorage.setItem("loginEfetuado", nome);
		user.textContent = nome;
		document.getElementById("inputCad").style.border = "3px solid green"
		document.getElementById("senhaCad").style.border = "3px solid green"
		document.getElementById("inputCad").style.color = "green"
		document.getElementById("senhaCad").style.color = "green"
		painelLogin.remove();
		pnlCadatsro.remove();
		location.reload()
	});
	criarConta.addEventListener("click", async function () {
		const nome = document.getElementById("nomeInput").value.trim();
		const email = document.getElementById("input").value.trim();
		const senha = document.getElementById("senha").value;
		const painelCadastro = document.getElementById("cadastroSit");

		if (!nome || !email || !senha) {
			painelCadastro.textContent =
				"Preencha nome, e-mail e senha para criar a conta.";
				document.getElementById("nomeInput").style.border = "3px solid red"
				document.getElementById("input").style.border = "3px solid red"
				document.getElementById("senha").style.border = "3px solid red"
			return;
		}


		const { data, error } = await banco.auth.signUp({
			email,
			password: senha,
			options: {
				emailRedirectTo:
					"https://guilhermecollisoares10-web.github.io/Controle-de-piscina/",
				data: {
					nome: nome,
				}
			}
		});

		if (error) {
			painelCadastro.textContent =
				"Não foi possível criar a conta: " + error.message;
			console.error(error);
			return;
		}

		if (data.session) {
			const erroPerfil = await garantirPerfil(data.user);

			if (erroPerfil) {
				painelCadastro.textContent =
					"Conta criada, mas não foi possível salvar o perfil: " + erroPerfil;
				console.error(erroPerfil);
				return;
			}

			localStorage.setItem("loginEfetuado", nome);
			user.textContent = nome;
			painelCadastro.textContent = "Conta criada.";
			document.getElementById("nomeInput").style.border = "3px solid green"
			document.getElementById("input").style.border = "3px solid green"
			document.getElementById("senha").style.border = "3px solid green"
			painelLogin.classList.remove("show");
		} else {
			painelCadastro.textContent =
				"Conta criada. Confirme o e-mail e depois entre com sua conta.";
		}
	});
}
});

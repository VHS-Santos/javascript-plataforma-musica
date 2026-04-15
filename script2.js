 const player = document.getElementById('player-principal');
        const source = document.getElementById('audio-source');
        const displayNome = document.getElementById('nome-atual');
        const capaElemento = document.getElementById('capa-atual');
        const listaElementos = document.querySelectorAll('.item-musica');
        const fundoDinamico = document.getElementById('fundo-dinamico');
        const colorThief = new ColorThief();
        
        const btnPlayPause = document.getElementById('btn-play-pause');
        const btnAnterior = document.getElementById('btn-anterior');
        const btnProximo = document.getElementById('btn-proximo');
        const sliderVolume = document.getElementById('slider-volume');
        const iconeVolume = document.getElementById('icone-volume');
        
        const barraProgresso = document.getElementById('container-progresso');
        const progressoPreenchido = document.getElementById('progresso-preenchido');
        const tempoAtualTexto = document.getElementById('tempo-atual');
        const tempoTotalTexto = document.getElementById('tempo-total');
        const searchInput = document.getElementById('searchInput');
        const itensMusica = document.querySelectorAll('.item-musica');
       

        let indiceAtual = -1;

        // 2. FUNÇÃO PRINCIPAL (Tocar Música)
function tocarMusica(arquivo, nome, index, capa, artista) {
    console.log("Tentando tocar:", nome, "de", artista);
    
    const player = document.getElementById('player-principal');
    const source = document.getElementById('audio-source');
    
    // Atualiza o arquivo de áudio
    source.src = 'musicas/' + arquivo;
    
    // Atualiza a capa
    const elCapa = document.getElementById('capa-atual');

// Garanta que o caminho comece com /static/ e use a variável 'capa'
if (elCapa) {
    elCapa.src = 'musicas/' + capa; 
    elCapa.style.display = 'block';
}
    
    // ATUALIZA OS TEXTOS (Onde o erro deve estar)
    document.getElementById('nome-atual').innerHTML = `<strong>${nome}</strong>`;
    
    // Se o nome do artista foi enviado, ele troca. Se não, avisa no console.
    if (artista) {
        document.getElementById('artista-atual').innerText = artista;
    } else {
        console.error("Você esqueceu de passar o nome do artista no HTML!");
    }
    player.load();
    player.play().catch(e => console.error("Erro ao tocar:", e));
    
}
            
            // Sua "Mágica das Cores" (ColorThief)
            capaElemento.onload = () => {
                try {
                    const palette = colorThief.getPalette(capaElemento, 3);
                    const color1 = `rgb(${palette[0][0]}, ${palette[0][1]}, ${palette[0][2]})`;
                    fundoDinamico.style.background = `radial-gradient(circle at center, ${color1} 0%, #000 80%)`;
                } catch (e) {
                    fundoDinamico.style.background = '#000';
                }
            };

            // Destaque na lista (Suas cores originais)
            listaElementos.forEach(el => {
                el.style.background = "#181818";
                el.style.borderLeft = "4px solid transparent";
            });
          // Onde está 'listaElementos[indice]', mude para 'indiceAtual'
if (listaElementos[indiceAtual]) {
    listaElementos[indiceAtual].style.background = "#282828";
    listaElementos[indiceAtual].style.borderLeft = "4px solid #1DB954";
}
            

            player.load();
            player.play();
            btnPlayPause.innerText = "⏸";
        

        // 3. EVENTOS DE CONTROLE (Cliques)
        btnPlayPause.addEventListener('click', () => {
            if (player.paused) {
                player.play();
                btnPlayPause.innerText = "⏸";
            } else {
                player.pause();
                btnPlayPause.innerText = "▶";
            };
            console.log(indiceAtual)
        });
        
        // atualiza inidice ao clicar em qualquer elemento
        listaElementos.forEach((elemento, index) => {
             elemento.addEventListener('click', () =>{
                indiceAtual = index;

            });
        })

        btnProximo.addEventListener('click', () => {
            let proximoIndice = (indiceAtual + 1) % listaElementos.length;
            listaElementos[proximoIndice].click();
        });

        btnAnterior.addEventListener('click', () => {
            let indiceAnterior = (indiceAtual - 1 + listaElementos.length) % listaElementos.length;
            listaElementos[indiceAnterior].click();
        });

        player.addEventListener('ended', () => {
            btnProximo.click(); // Pula automático ao acabar
        });

        // 4. BARRA DE PROGRESSO E VOLUME
        player.addEventListener('timeupdate', () => {
            const porcentagem = (player.currentTime / player.duration) * 100;
            progressoPreenchido.style.width = porcentagem + "%";
            tempoAtualTexto.innerText = formatarTempo(player.currentTime);
        });

        player.addEventListener('loadedmetadata', () => {
            tempoTotalTexto.innerText = formatarTempo(player.duration);
        });

        barraProgresso.addEventListener('click', (e) => {
            const larguraTotal = barraProgresso.clientWidth;
            const cliqueX = e.offsetX;
            player.currentTime = (cliqueX / larguraTotal) * player.duration;
        });

        sliderVolume.addEventListener('input', (e) => {
            player.volume = e.target.value;
            const v = e.target.value;
            iconeVolume.innerText = v == 0 ? "🔇" : v < 0.5 ? "🔉" : "🔊";
        });

        function formatarTempo(segundos) {
            const min = Math.floor(segundos / 60);
            const seg = Math.floor(segundos % 60);
            return `${min}:${seg < 10 ? '0' : ''}${seg}`;
        }
        searchInput.addEventListener('input', () => {
    const termoBusca = searchInput.value.toLowerCase(); // Pega o que foi digitado em minúsculo

    itensMusica.forEach(item => {
        // Pega o texto do nome da música e do artista
        const nomeMusica = item.querySelector('.textos span').innerText.toLowerCase();
        const nomeArtista = item.querySelector('.textos small').innerText.toLowerCase();

        // Se o termo de busca estiver no nome ou no artista, mostra o item. Se não, esconde.
        if (nomeMusica.includes(termoBusca) || nomeArtista.includes(termoBusca)) {
            item.style.display = "flex"; // Volta a exibir
        } else {
            item.style.display = "none"; // Esconde
        }
    });
});


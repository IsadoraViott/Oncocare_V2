function getNotaIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    const nota_id = params.get("id");
    console.log("ID extraído da URL:", nota_id);
    return nota_id;
}

async function loadNotaEspecifica() {
    const id = getNotaIdFromURL();
    if (!id) return;
    

    try {
        const response = await fetch(`http://localhost:3002/notas/${id}`);
        const result = await response.json();
        let container = document.getElementById("notas_especificas");
        container.innerHTML = '';

        if (result.success && result.data) {
            const nota = result.data;
            const divNota = document.createElement('div');
            divNota.classList.add('class');
            divNota.innerHTML = `
                <div id="icones">
                    <div id="icones-seta">
                        <a href="./blocoDeNotas.html"><img src="./assents/seta.png" alt="" class="img-icones-seta"></a>
                    </div>
                    <h2 class="titulo-das-notas">${nota.titulo}</h2>
                    <div id="icones_funcoes">
                        
                        <button id="button_notas" onclick="adicionar(event)"><img src="./assents/imagem.png" alt="" class="img-icones-img"></button>
                        <button id="button_notas" onclick="adicionarconteudo()"><img src="./assents/salvar.png" alt="" class="img-icones-img"></button>
                        <button id="button_notas" onclick="deletarNota(${nota.id}, this.closest('.class'))"><img src="./assents/lixo.png" alt="" class="img-icones-img"></button>
                    </div>
                </div>
                <input type="file" id="file" multiple>
                <div id="conteudos">
                    <div id="conteudo-notas">
                        <h3 class="titulo-das-notas">
                            <textarea class="nota" name="conteudo" id="conteudo" maxlength="460">${nota.conteudo ?? ""}</textarea>
                        </h3>
                    </div>
                    <div id="imagens_da_nota"></div>
                </div>
            `;
            

            container.appendChild(divNota);
        }
    } catch (error) {
        console.error("Erro ao carregar nota específica", error);
    }
}

async function adicionarconteudo() {
    const conteudo = document.getElementById('conteudo').value;
    const id = getNotaIdFromURL();

    const data = { conteudo };

    try {
        const response = await fetch(`http://localhost:3002/notas/${id}/conteudo`, {
            method: 'PUT',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const results = await response.json();

        if (results.success) {
            alert('Conteúdo atualizado com sucesso');
            window.location.reload();
        } else {
            alert(results.message);
        }
    } catch (error) {
        console.log("Erro ao atualizar conteúdo", error);
    }
}

async function deletarNota(id, linha) {
    const confirmar = window.confirm("Você tem certeza que deseja deletar esta nota?");
    if (!confirmar) return;

    try {
        const response = await fetch(`http://localhost:3002/notas/${id}`, {
            method: 'DELETE',
        });
        const result = await response.json();

        if (result.success) {
            linha.remove();
            alert(result.message);
            setTimeout(() => {
                window.location.assign("blocoDeNotas.html");
            }, 500);
        } else {
            alert("Erro ao deletar nota.");
        }
    } catch (error) {
        console.error("Erro ao excluir a nota:", error);
        alert("Erro ao excluir a nota.");
    }
}

async function loadImagem(id) {

    try {
        const response = await fetch(`http://localhost:3002/anotacoes/${id}`);
        const data = await response.json();
        const images = 'http://localhost:3002/uploads';
        let container = document.getElementById("imagens_da_nota");
        console.log(data);
        if (data.success && data.data) {
            data.data.forEach(imagem => {
                const div = document.createElement('div');
                div.classList.add("fundo-postagens");
            div.innerHTML = `
            <img id = "img_colocada"src="${images}/${imagem.image}" alt="Imagem da nota">
            <button onclick="deletarImg(${imagem.id}, this.closest('.fundo-postagens'))"><img src="./assents/lixo.png" alt="" class="img-icones-lixoimg"></button>
            `;
                container.appendChild(div);
            });
        }
    } catch (error) {
        console.error("Erro ao carregar imagens:", error);
    }
}

async function adicionar(event) {
    event.preventDefault();

    const files = document.getElementById("file").files;
    const id = getNotaIdFromURL(); 

    if (!files.length || !id) {
        alert("Selecione uma ou mais imagens e certifique-se que o ID da nota existe.");
        return;
    }

    const formData = new FormData();

    for (let i = 0; i < files.length; i++) {
        formData.append("files", files[i]);
    }
    formData.append("id", id);

    try {
        const response = await fetch('http://localhost:3002/imagem/adicionar', {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            alert(result.message);
            loadImagem(id); 
        } else {
            alert(result.message);
        }

    } catch (error) {
        console.error("Erro ao adicionar imagem:", error);
        alert("Erro ao adicionar imagem.");
    }
}


async function deletarImg(id, linha) {
    const confirmar = window.confirm("Você tem certeza que deseja deletar essa imagem?");
    if (!confirmar) return;
    console.log(id)
    try {
        const response = await fetch(`http://localhost:3002/imagens/${id}`, {
            method: 'DELETE',
        });
        const result = await response.json();

        if (result.success) {
            linha.remove();
            alert(result.message);
            setTimeout(() => {
            }, 500);
        } else {
            alert("Erro ao deletar imagem.");
        }
    } catch (error) {
        console.error("Erro ao excluir a imagem:", error);
        alert("Erro ao excluir a imagem.");
    }
}

loadNotaEspecifica();
loadImagem(getNotaIdFromURL());

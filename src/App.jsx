import { useState } from "react";

function App() {

    const [texto, setTexto] = useState("");
    const [tarefas, setTarefas] = useState([]);

    function adicionarTarefa() {
        if (texto.trim() !== "") {
            if (tarefas.includes(texto)) {
                alert("Essa tarefa já foi adicionada!");
                return;
            }
            setTarefas([...tarefas, {
                texto: texto,
                concluida: false
            }]);
            setTexto("");
        }
    }

    function removerTarefa(indiceRemover) {
        const novaLista = tarefas.filter(
            (_, indice) => indice !== indiceRemover
        );

        setTarefas(novaLista);
    }

    function limparTarefas() {
        setTarefas([]);
    }

    function concluirTarefa(indiceSelecionado) {
        const novaLista = tarefas.map(
            (tarefa, indice) => {
                if (indice === indiceSelecionado) {
                    return {
                        ...tarefa,
                        concluida: !tarefa.concluida
                    };
                }
                return tarefa;
            }
        );
        setTarefas(novaLista);
    }

    return (
        <div>
            <h1>Lista de Tarefas</h1>

            <input
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        adicionarTarefa();
                    }
                }}
                placeholder="Digite uma tarefa"
            />

            <p>
                Você digitou: {texto}
            </p>

            <button onClick={adicionarTarefa}>
                Adicionar
            </button>

            {
                tarefas.length === 0 &&
                <p>Nenhuma tarefa cadastrada.</p>
            }

            <ul>
                {tarefas.map((tarefa, indice) => (
                    <li 
                    key={indice}
                    style={{ marginBottom: "10px" }}>
                        <span
                            style={{
                                textDecoration:
                                    tarefa.concluida
                                        ? "line-through"
                                        : "none"
                            }}
                        >
                            {tarefa.texto}
                        </span>

                        <button
                            onClick={() => concluirTarefa(indice)}
                        >
                            {
                                tarefa.concluida
                                    ? "Desfazer"
                                    : "Concluir"
                            }
                        </button>

                        <button onClick={
                            () => {
                                if (window.confirm("Tem certeza que deseja remover essa tarefa?")) {
                                    removerTarefa(indice)
                                }
                            }
                        }
                            style={{ marginLeft: "10px" }}>
                            Remover
                        </button>
                    </li>
                ))}
            </ul>

            <p>Total tarefas: {tarefas.length}</p>

            <button onClick={limparTarefas}>
                Limpar Tarefas
            </button>
        </div>
    );
}

export default App;
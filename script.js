// Função utilitária para converter HH:MM em minutos
function timeToMinutes(timeStr) {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

// Função para converter minutos em HH:MM
function minutesToTime(mins) {
  const hours = Math.floor(mins / 60);
  const minutes = mins % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

// Verifica se um horário está dentro do período noturno
function isNoturno(minuto, inicioNoturno, fimNoturno) {
  if (inicioNoturno < fimNoturno) {
    return minuto >= inicioNoturno && minuto < fimNoturno;
  } else {
    return minuto >= inicioNoturno || minuto < fimNoturno;
  }
}

// Calcula horas normais e noturnas de um turno
function calcularTurno(entradaStr, saidaStr, inicioNoturno, fimNoturno) {
  if (!entradaStr || !saidaStr) return { normais: 0, noturnas: 0 };

  let entrada = timeToMinutes(entradaStr);
  let saida = timeToMinutes(saidaStr);

  if (saida <= entrada) saida += 1440; // cruzou a meia-noite

  let normais = 0;
  let noturnas = 0;

  for (let i = entrada; i < saida; i++) {
    const minutoAtual = i % 1440;
    if (isNoturno(minutoAtual, inicioNoturno, fimNoturno)) {
      noturnas++;
    } else {
      normais++;
    }
  }

  return { normais, noturnas };
}

// Atualiza todos os turnos
function atualizarJornadas() {
  const inicioNoturno = timeToMinutes(document.getElementById('inicioNoturno').value);
  const fimNoturno = timeToMinutes(document.getElementById('fimNoturno').value);

  let totalNormais = 0;
  let totalNoturnas = 0;

  for (let i = 0; i < 5; i++) {
    const entrada = document.getElementById(`entrada${i}`).value;
    const saida = document.getElementById(`saida${i}`).value;

    const { normais, noturnas } = calcularTurno(entrada, saida, inicioNoturno, fimNoturno);
    const total = normais + noturnas;

    document.getElementById(`normais${i}`).textContent = minutesToTime(normais);
    document.getElementById(`noturnas${i}`).textContent = minutesToTime(noturnas);
    document.getElementById(`total${i}`).textContent = minutesToTime(total);

    totalNormais += normais;
    totalNoturnas += noturnas;
  }

  document.getElementById('totalNormais').textContent = minutesToTime(totalNormais);
  document.getElementById('totalNoturnas').textContent = minutesToTime(totalNoturnas);
  document.getElementById('totalGeral').textContent = minutesToTime(totalNormais + totalNoturnas);
}

// Adiciona eventos aos inputs
document.querySelectorAll('input[type="time"]').forEach(input => {
  input.addEventListener('input', atualizarJornadas);
});

// Atualiza ao carregar
window.addEventListener('DOMContentLoaded', atualizarJornadas);

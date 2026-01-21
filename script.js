function selectInstrument(id) {
  const instruments = document.querySelectorAll(".instrument");

  instruments.forEach(inst => {
    inst.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

function clearSelection() {
  const instruments = document.querySelectorAll(".instrument");

  instruments.forEach(inst => {
    inst.classList.remove("active");
  });
}

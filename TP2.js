// Exercice 1
function addition(a, b) {
  return a + b;
}

function estPair(n) {
  if (n % 2 == 0) {
    return true;
  }
  return false;
}

console.log(addition(3, 4));
console.log(addition(10, -2));
console.log(estPair(6));
console.log(estPair(9));

// Exercice 2
const addition2 = function(a, b) {
  return a + b;
};

const estPair2 = function(n) {
  return n % 2 == 0;
};

const multiplier = function(a, b) {
  return a * b;
};

const maximum = function(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
};

console.log(addition2(2, 5));
console.log(estPair2(4));
console.log(multiplier(3, 5));
console.log(maximum(14, 9));

// Exercice 3
const multiplier2 = (a, b) => a * b;
const maximum2 = (a, b) => {
  if (a > b) return a;
  return b;
};

const carre = (n) => n * n;

const estMajeur = (age) => age >= 18;

const calculerPrixTTC = (prixHT) => prixHT + prixHT * 0.2;

console.log(multiplier2(4, 2));
console.log(maximum2(7, 12));
console.log(carre(5));
console.log(estMajeur(21));
console.log(estMajeur(16));
console.log(calculerPrixTTC(100));

// Exercice 4
const notes = [12, 8, 15, 6, 18, 10, 14];

const calculerMoyenne = function(tab) {
  let s = 0;
  for (let i = 0; i < tab.length; i++) {
    s = s + tab[i];
  }
  return s / tab.length;
};

const estAdmis = (note) => note >= 10;

const admis = notes.filter((n) => n >= 10);
console.log(admis);

const notesBonus = notes.map((n) => {
  if (n + 1 > 20) {
    return 20;
  }
  return n + 1;
});
console.log(notesBonus);

notes.forEach((n) => {
  console.log(n);
});

console.log(calculerMoyenne(notes));
console.log(estAdmis(12));

// Exercice 5
function calculer(a, b, operation) {
  return operation(a, b);
}

console.log(calculer(8, 2, function(a, b) {
  return a + b;
}));

console.log(calculer(8, 2, (a, b) => a + b));

console.log(calculer(8, 2, (a, b) => a - b));
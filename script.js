let records = JSON.parse(localStorage.getItem("gradeRecords")) || [];
let editIndex = -1;

// 🔥 STRICT LIMIT 0–100
function limit(val){
    val = Number(val);

    if(isNaN(val) || val < 0){
        return 0;
    }
    if(val > 100){
        alert("⚠️ Only 0–100 is allowed!");
        return 100;
    }
    return val;
}

// GET ELEMENTS
const nameEl = document.getElementById("name");

const q1 = document.getElementById("q1");
const q2 = document.getElementById("q2");
const q3 = document.getElementById("q3");

const l1 = document.getElementById("l1");
const l2 = document.getElementById("l2");
const l3 = document.getElementById("l3");

const quizTotal = document.getElementById("quizTotal");
const labTotal = document.getElementById("labTotal");

const quizDisplay = document.getElementById("quizDisplay");
const labDisplay = document.getElementById("labDisplay");

const g3 = document.getElementById("g3");
const g4 = document.getElementById("g4");
const g5 = document.getElementById("g5");

// 🔥 AUTO COMPUTE (FIXED + REAL-TIME)
function autoCompute(){

    // QUIZ
    let qv1 = limit(q1.value);
    let qv2 = limit(q2.value);
    let qv3 = limit(q3.value);

    q1.value = qv1;
    q2.value = qv2;
    q3.value = qv3;

    // LAB
    let lv1 = limit(l1.value);
    let lv2 = limit(l2.value);
    let lv3 = limit(l3.value);

    l1.value = lv1;
    l2.value = lv2;
    l3.value = lv3;

    let quizAvg = (qv1 + qv2 + qv3) / 3;
    let labAvg = (lv1 + lv2 + lv3) / 3;

    quizTotal.value = quizAvg.toFixed(2);
    labTotal.value = labAvg.toFixed(2);

    quizDisplay.value = quizAvg.toFixed(2);
    labDisplay.value = labAvg.toFixed(2);
}

// REAL-TIME LISTENER
[q1,q2,q3,l1,l2,l3].forEach(el=>{
    el.addEventListener("input", autoCompute);
});

// ALSO LIMIT G3 G4 G5 (IMPORTANT FIX)
[g3,g4,g5].forEach(el=>{
    el.addEventListener("input", ()=>{
        el.value = limit(el.value);
    });
});

// 🔥 CALCULATE FINAL GRADE
function calculate(){

    const nameVal = nameEl.value || "Unnamed";

    let quiz = limit(quizDisplay.value);
    let lab = limit(labDisplay.value);
    let assign = limit(g3.value);
    let att = limit(g4.value);
    let exam = limit(g5.value);

    const final =
        (quiz * 0.20) +
        (lab * 0.30) +
        (assign * 0.10) +
        (att * 0.10) +
        (exam * 0.30);

    document.getElementById("result").innerHTML =
        `🎯 ${nameVal}'s Final Grade: ${final.toFixed(2)}`;

    const data = {
        name: nameVal,
        quiz: quiz.toFixed(2),
        lab: lab.toFixed(2),
        assign,
        att,
        exam,
        final: final.toFixed(2)
    };

    if(editIndex === -1){
        records.push(data);
    } else {
        records[editIndex] = data;
        editIndex = -1;
    }

    localStorage.setItem("gradeRecords", JSON.stringify(records));
    renderRecords();
}

// DELETE
function deleteRecord(i){
    records.splice(i,1);
    localStorage.setItem("gradeRecords", JSON.stringify(records));
    renderRecords();
}

// EDIT
function editRecord(i){
    const r = records[i];

    nameEl.value = r.name;
    quizDisplay.value = r.quiz;
    labDisplay.value = r.lab;
    g3.value = r.assign;
    g4.value = r.att;
    g5.value = r.exam;

    editIndex = i;
}

// DISPLAY TABLE
function renderRecords(){
    const tbody = document.getElementById("recordBody");
    tbody.innerHTML = "";

    records.forEach((r,i)=>{
        tbody.innerHTML += `
        <tr>
            <td style="text-align:left;">${r.name}</td>
            <td>${r.quiz}</td>
            <td>${r.lab}</td>
            <td>${r.assign}</td>
            <td>${r.att}</td>
            <td>${r.exam}</td>
            <td><b>${r.final}</b></td>
            <td>
                <button onclick="editRecord(${i})">✏️</button>
                <button onclick="deleteRecord(${i})">🗑</button>
            </td>
        </tr>`;
    });
}

renderRecords();
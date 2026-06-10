let friendsData = [];

// Focus first input on load
window.onload = () => document.getElementById('friendName').focus();

// Enter key logic
document.getElementById('friendName').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') document.getElementById('amountSpent').focus();
});

document.getElementById('amountSpent').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addFriendEntry();
        document.getElementById('friendName').focus();
    }
});

function addFriendEntry() {
    const nameNode = document.getElementById('friendName');
    const amtNode = document.getElementById('amountSpent');

    if (!nameNode.value.trim()) return;

    const name = nameNode.value;
    const spent = parseFloat(amtNode.value) || 0;

    friendsData.push({ name, spent });

    const list = document.getElementById('friendList');
    const li = document.createElement('li');
    li.innerHTML = `<span>👤 ${name}</span> <span><b>$</b>${spent.toFixed(2)}</span>`;
    list.appendChild(li);

    nameNode.value = "";
    amtNode.value = "";
}

function calculateSettlement() {
    if (friendsData.length < 2) return alert("Add at least 2 people! 👥");

    let total = friendsData.reduce((acc, curr) => acc + curr.spent, 0);
    let avg = total / friendsData.length;
    let netBalances = friendsData.map(f => ({ name: f.name, bal: f.spent - avg }));
    let settlementSteps = [];

    // Settlement Algorithm
    for (let i = 0; i < netBalances.length; i++) {
        while (netBalances[i].bal < -0.01) {
            for (let j = 0; j < netBalances.length; j++) {
                if (netBalances[j].bal > 0.01) {
                    let transfer = Math.min(Math.abs(netBalances[i].bal), netBalances[j].bal);
                    settlementSteps.push(`💸 <b>${netBalances[i].name}</b> pays <b>$${transfer.toFixed(2)}</b> to <b>${netBalances[j].name}</b>`);
                    netBalances[i].bal += transfer;
                    netBalances[j].bal -= transfer;
                    if (netBalances[i].bal >= -0.01) break;
                }
            }
        }
    }

    const output = document.getElementById('output');
    const dlBtn = document.getElementById('downloadBtn');
    
    output.style.display = "block";
    dlBtn.style.display = "block";
    
    output.innerHTML = `
        <div style="text-align:center; margin-bottom:15px; border-bottom:1px solid rgba(255,255,255,0.2); padding-bottom:10px;">
            <h3 style="color:#00ff88;">Settlement Report</h3>
            <p>Total: $${total.toFixed(2)} | Each Pays: $${avg.toFixed(2)}</p>
        </div>
        <div>${settlementSteps.length > 0 ? settlementSteps.join("<br>") : "Everyone is even! ✅"}</div>
    `;

    output.scrollIntoView({ behavior: 'smooth' });
}

function downloadResultImage() {
    const target = document.getElementById('output');
    html2canvas(target, {
        backgroundColor: "#121212",
        scale: 2
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'Trip_Settlement.png';
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
}

function clearAll() {
    friendsData = [];
    document.getElementById('friendList').innerHTML = "";
    document.getElementById('output').style.display = "none";
    document.getElementById('downloadBtn').style.display = "none";
    document.getElementById('friendName').focus();
}
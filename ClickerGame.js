const gemCount = document.getElementById("Gem-Amount");
let gem = Number(gemCount.textContent);
let value = 1;


const gpctxt = document.getElementById("gpc-text");
const gpstxt = document.getElementById("gps-text");
let gpc = Number(gpctxt.textContent);
let gps = Number(gpstxt.textContent);

function updatestats(upgrade){
   if(upgrade.name === `clicker`){
    gpc = 1 + upgrade.lvl * upgrade.gemMultiplier
   }
   else{
    gps = gps + upgrade.gemMultiplier * 5
   }
   gpctxt.textContent = gpc
   gpstxt.textContent = gps
}

const upgrades = [
    {
        name: `clicker`,
        Nth: 1,
        cost: Number(document.getElementById("cost1").textContent),
        lvl: Number(document.getElementById("level1").textContent),
        nextlvl: Number(document.getElementById("nextlvlinfo1").textContent),
        gemMultiplier: 2,
        costMultiplier: 1.12
    },
    {
        name: `pickaxe`,
        Nth: 2,
        cost: Number(document.getElementById("cost2").textContent),
        lvl: Number(document.getElementById("level2").textContent),
        nextlvl: Number(document.getElementById("nextlvlinfo2").textContent),
        gemMultiplier: 5,
        costMultiplier: 1.2
    },
    {
        name: `miner`,
        Nth: 3,
        cost: Number(document.getElementById("cost3").textContent),
        lvl: Number(document.getElementById("level3").textContent),
        nextlvl: Number(document.getElementById("nextlvlinfo3").textContent),
        gemMultiplier: 10,
        costMultiplier: 1.4
    }
]



function increment(){
    gem += value;
    gemCount.textContent = gem ;
}

function buyUpgrade(upgrade){
    const matchedUpgrade = upgrades.find((u) => {
        if(u.name === upgrade) return u
    })
    if(gem >= matchedUpgrade.cost){
        Math.round(gem -= matchedUpgrade.cost)
        matchedUpgrade.lvl ++
        matchedUpgrade.cost = Math.round(matchedUpgrade.cost *= matchedUpgrade.costMultiplier)
        matchedUpgrade.nextlvl = Math.round((matchedUpgrade.lvl + 1) * matchedUpgrade.gemMultiplier)

        updatestats(matchedUpgrade)
        
        document.getElementById(`level${matchedUpgrade.Nth}`).textContent = matchedUpgrade.lvl
        document.getElementById(`cost${matchedUpgrade.Nth}`).textContent = matchedUpgrade.cost
        document.getElementById(`nextlvlinfo${matchedUpgrade.Nth}`).textContent = matchedUpgrade.nextlvl
        
        if(matchedUpgrade.name === `clicker`){
            value += upgrades[0].gemMultiplier
            gemCount.textContent = gem ;
        }
        else{
            setInterval(() => {
                gem += matchedUpgrade.lvl * matchedUpgrade.gemMultiplier
                gemCount.textContent = gem ;
            },200
            )
        }
    }
}


setInterval(() => {
    gem += Math.floor(gps / 5)
    gemCount.textContent = gem ;
},200
)


function save(){
    localStorage.clear();

    upgrades.map((upgrade) => {
        
        const obj = JSON.stringify({
            lvl: upgrade.lvl,
            cost: upgrade.cost,
            nextlvl: upgrade.nextlvl,

        })
        localStorage.setItem(upgrade.name, obj)
})
        localStorage.setItem(`gpc`, JSON.stringify(gpc))
        localStorage.setItem(`gps`, JSON.stringify(gps))
        localStorage.setItem(`gem`, JSON.stringify(gem))
}
function load(){
    upgrades.map((upgrade) => {
        const savedValues = JSON.parse(localStorage.getItem(upgrade.name))

        upgrade.cost = savedValues.cost
        upgrade.lvl = savedValues.lvl
        upgrade.nextlvl = savedValues.nextlvl

        document.getElementById(`cost${upgrade.Nth}`).textContent = upgrade.cost
        document.getElementById(`level${upgrade.Nth}`).textContent = upgrade.lvl
        document.getElementById(`nextlvlinfo${upgrade.Nth}`).textContent = upgrade.nextlvl
})

 gpc = JSON.parse(localStorage.getItem(`gpc`))
 gps = JSON.parse(localStorage.getItem(`gps`))
 gem = JSON.parse(localStorage.getItem(`gem`))

 document.getElementById("Gem-Amount").textContent = gem
 document.getElementById("gpc-text").textContent = gpc
 document.getElementById("gps-text").textContent = gps
 value = gpc
}





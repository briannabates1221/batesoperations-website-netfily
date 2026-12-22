// Hero inspection: the pair starts at thumbnail size, then opens for checking.
(function () {
  var table = document.querySelector("[data-inspect]");
  if (!table) return;
  var title = document.getElementById("i-title");
  var text = document.getElementById("i-text");
  var count = document.getElementById("i-count");
  var toggle = document.getElementById("i-toggle");
  var found = 0;

  function size(thumb) {
    table.classList.toggle("is-thumb", thumb);
    toggle.textContent = thumb ? "View at full size" : "Back to thumbnail";
    if (thumb) {
      title.textContent = "At thumbnail size, they look the same.";
      text.textContent = "One is the approved reference. One is the AI file. Open them up and look again.";
    } else if (found < 2) {
      title.textContent = "Two details changed.";
      text.textContent = "Click the parts of the AI file that do not match the reference.";
    } else {
      verdict();
    }
    count.textContent = thumb ? "" : found + " of 2 found";
  }

  function verdict() {
    title.textContent = "Decision: Reject";
    text.textContent = "The label says Oak Wash, 200 mL. The reference says Oat Wash, 250 mL. Restore the approved artwork and recheck.";
  }

  toggle.addEventListener("click", function () {
    size(!table.classList.contains("is-thumb"));
  });

  table.querySelectorAll(".spot").forEach(function (spot) {
    spot.addEventListener("click", function () {
      if (spot.classList.contains("found")) return;
      if (spot.dataset.diff) {
        spot.classList.add("found");
        found += 1;
        if (found === 2) verdict();
        else {
          title.textContent = "That is one.";
          text.textContent = spot.dataset.diff;
        }
      } else {
        spot.classList.add("same");
        title.textContent = "This part matches.";
        text.textContent = spot.dataset.same;
      }
      count.textContent = found + " of 2 found";
    });
  });

  toggle.hidden = false;
  size(true);
})();


(()=>{
 const el=id=>document.getElementById(id), i=el('images'), k=el('skus');
 if(!i)return;
 const f=i.form, b=f.querySelector('[type=submit]'), local=true;
 const now=new Date();
 el('deadline').min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
 function update(){
 const over=i.valueAsNumber>50||k.valueAsNumber>15;
 el('fit').textContent=over?'This exceeds the $149 pilot. Request a separate quote or reduce the batch.':i.valueAsNumber>0&&k.valueAsNumber>0?'Within the $149 quantity limits. Timing still needs confirmation.':'';
 f.elements.namedItem('request').value=over?'Separate quote':'Check a batch';
 b.textContent=over?'Request a separate quote':'Request availability';
 el('draft').hidden=true;
 }
 f.addEventListener('input',update);update();
 el('copy').hidden=false;
 function prepare(){
 if(!f.reportValidity())return;
 el('message').value=['Bates Operations — '+f.elements.namedItem('request').value,...['name','email','studio','images','skus','deadline','notes'].map(id=>el(id).value?id+' — '+el(id).value:'').filter(Boolean)].join('\n');
 el('draft').hidden=false;el('message').select();
 }
 el('copy').onclick=prepare;
 if(local){b.hidden=true;b.style.display='none';el('copy').textContent='Prepare my message';f.onsubmit=e=>{e.preventDefault();prepare()}}
})();

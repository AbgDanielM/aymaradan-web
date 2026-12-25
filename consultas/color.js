try{const c=localStorage.getItem('color');if(/^[a-z]+$/.test(c||''))document.documentElement.dataset.color=c}catch{}

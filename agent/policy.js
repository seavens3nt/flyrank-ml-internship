function decide(request,data){
 const words=request.toLowerCase()
 if(/publish|send|delete|edit|upload/.test(words))return 'Blocked. This desk only recommends a queue.'
 const count=/\b(count|declines?|hits)\b/.test(words),reach=/\b(reach|exposure|impressions)\b/.test(words)
 if(count===reach)return 'Choose one goal. Type count or reach.'
 const choices=['rule','forest']
 if(!Number.isSafeInteger(data?.slots)||data.slots<1||!choices.every(k=>Number.isSafeInteger(data[k]?.hits)&&data[k].hits>=0&&data[k].hits<=data.slots&&Number.isSafeInteger(data[k].loss)))return 'Check input. Supply slots, hits and net loss for both methods.'
 const key=count?'hits':'loss'
 const compareHits=()=>data.forest.hits-data.rule.hits
 const compareLoss=()=>data.forest.loss-data.rule.loss
 const margin=count?compareHits():compareLoss()
 if(!margin)return 'Tie. Ask a reviewer to compare costs.'
 const winner=margin>0?'forest':'rule'
 return [count?'Compare decline counts':'Compare net impression loss', 'Rule  '+data.rule[key].toLocaleString('en-US')+'    /    Forest  '+data.forest[key].toLocaleString('en-US'), 'Review the '+winner+' queue first.',Math.abs(margin).toLocaleString('en-US')+(count?' additional declines':' more net impressions lost')+' across '+data.slots+' slots.',count?'Check for large misses before editing.':'Check whether the loss reflects seasonal demand.','Observed outcomes only. A reviewer must approve any change.'].join('\n')
}

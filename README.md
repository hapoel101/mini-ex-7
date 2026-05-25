# mini-ex-7
https://github.com/hapoel101/mini-ex-7.git

1. console.log(1);     -> synchronous. runs '1' immediately
   setTimeout(... console.log(2);  -> macrotask. therefore '2' runs in the end.
   Promise.resolve().then(() => {console.log(3);  -> microtask, runs '3' after the current synchronous and before the macrotask
   console.log(4) -> synchronous. runs '4' immediately.
   
   in conclusion: synchronous code -> microtasks ->macrotasks.
   therefore 1->4->3->2

2. setTimeout(() => console.log(1), 0); -> '1' in the macrotask. runs in the end
   Promise.resolve().then(() =>... -> all the remaining code is in the microtask.
   in the first "promise" console.log(2); -> will run first in the microtask
   setTimeout(() => console.log(3), 0);  -> '3' added to the macrotask (after '1')
   in the nested "promise"console.log(4); -> runs '4' (after the '2' of the first "promise")

   in conclusion: no synchronous -> microtask '2','4' -> macrotask '1','4'
   therefore 2->4->1->3

3.   console.log(4);  -> synchronous. runs '4' immediately
     demo(); -> enters the  async function
     console.log(1); -> runs '4' immediately
     await Promise.resolve(); -> puts the following code in microtask and gets back to the code outside the function.
     onsole.log(5);  -> synchronous. runs '5' immediately
     console.log(2); -> adds '2' to micro task
     await Promise.resolve(); console.log(3); adds '3' to micro task
     micro task runs '2','3'.
     
     in conclusion: '4','1','5','2','3'

4.  level1(); -> start level 1.
    console.log(6);  -> synchronous. runs '6' immediately
    await level2();  -> sends "console.log(7);" to microtask and runs level2.
    console.log(4);  -> synchronous. runs '4' immediately
    await level3();;  -> sends "console.log(5);" to microtask (before the '7' from level 1) and runs level3.
    console.log(1);  -> synchronous. runs '1' immediately
    await new Promise((resolve,reject) =>... -> the promise runs immediately
    console.log(2) -> runs '2'.
    promise resolved and the "console.log(3);;" added to microtask (before '5' from level 2)
    now the micro task runs '3' (from level3), '5' (from level 2) and '7' (from level 1).

    in conclusion: '6','4','1','2','3','5','7'

5.  level1(); -> start level 1.
    console.log(6);  -> synchronous. runs '6' immediately
    level2(); -> no "await" therefore the next code will not be added to microtask and will run without waiting for level 2 to end.
    in level2: console.log(4);  -> synchronous. runs '4' immediately.
    await level3(); -> sends "console.log(5);" to microtask and runs level 3.
    onsole.log(1);  -> synchronous. runs '1' immediately
    await new Promise((resolve,reject) =>... -> the "resolve" runs immediateley. therefore
    "console.log(2)" prints '2' but "console.log(3);" is added to microtask (before '5' from level2).
    now levels 2,3 are finished with '3','5' in microtask and
    "console.log(7);" from level 1 prints '7'.
    now microtask is printed. '3','5'.
     in conclusion: '6','4','1','2','7','3','5'
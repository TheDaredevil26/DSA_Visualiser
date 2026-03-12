const CONFIG = {
    DEFAULT_SIZE: 10,
    MIN_VAL: 20,
    MAX_VAL: 350,
    COLORS: {
        DEFAULT: '#64748b',
        COMPARE: '#f43f5e',
        RANGE: '#fbbf24',
        OVERWRITE: '#22c55e',
        SORTED: '#a855f7'
    }
};

let array = [];
let animationQueue = [];
let isSorting = false;

const visualizer = document.getElementById('visualizer');
const stepText = document.getElementById('stepDescription');
const speedInput = document.getElementById('speedRange');
const sortBtn = document.getElementById('sortBtn');
const resetBtn = document.getElementById('resetBtn');
const userInput = document.getElementById('userInput');
const submitBtn = document.getElementById('submitInput');

function init() {
    generateRandomArray();
    resetBtn.onclick = () => !isSorting && generateRandomArray();
    submitBtn.onclick = () => !isSorting && handleUserInput();
    sortBtn.onclick = startMergeSort;
}

function handleUserInput() {
    const val = userInput.value;
    const nums = val.split(',')
                    .map(n => parseInt(n.trim()))
                    .filter(n => !isNaN(n));

    if (nums.length < 2) {
        alert("Please enter at least 2 numbers separated by commas.");
        return;
    }
    
    array = nums;
    renderBars();
    stepText.innerText = `Loaded ${nums.length} custom values.`;
}

function generateRandomArray() {
    array = Array.from({ length: CONFIG.DEFAULT_SIZE }, () => 
        Math.floor(Math.random() * (CONFIG.MAX_VAL - CONFIG.MIN_VAL) + CONFIG.MIN_VAL)
    );
    renderBars();
    stepText.innerText = "Generated random array.";
}

function renderBars() {
    visualizer.innerHTML = '';
    array.forEach((val) => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${val}px`;
        
        const label = document.createElement('span');
        label.className = 'bar-value';
        label.innerText = val;
        
        bar.appendChild(label);
        visualizer.appendChild(bar);
    });
}

function mergeSort(arr, start, end) {
    if (start >= end) return;
    const mid = Math.floor((start + end) / 2);
    animationQueue.push(['DIVIDE', [start, end], `Dividing range [${start} to ${end}]`]);
    mergeSort(arr, start, mid);
    mergeSort(arr, mid + 1, end);
    merge(arr, start, mid, end);
}

function merge(arr, start, mid, end) {
    let left = arr.slice(start, mid + 1);
    let right = arr.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
        animationQueue.push(['COMPARE', [start + i, mid + 1 + j], `Comparing ${left[i]} and ${right[j]}`]);
        if (left[i] <= right[j]) {
            arr[k] = left[i];
            animationQueue.push(['OVERWRITE', [k, left[i]], `Placing ${left[i]} at index ${k}`]);
            i++;
        } else {
            arr[k] = right[j];
            animationQueue.push(['OVERWRITE', [k, right[j]], `Placing ${right[j]} at index ${k}`]);
            j++;
        }
        k++;
    }

    while (i < left.length) {
        arr[k] = left[i];
        animationQueue.push(['OVERWRITE', [k, left[i]], `Placing remaining ${left[i]} at index ${k}`]);
        i++; k++;
    }
    while (j < right.length) {
        arr[k] = right[j];
        animationQueue.push(['OVERWRITE', [k, right[j]], `Placing remaining ${right[j]} at index ${k}`]);
        j++; k++;
    }
}

async function animate() {
    const bars = document.getElementsByClassName('bar');
    const sleep = () => new Promise(res => setTimeout(res, 601 - speedInput.value));

    for (let step of animationQueue) {
        const [type, payload, msg] = step;
        stepText.innerText = msg;

        if (type === 'DIVIDE') {
            const [s, e] = payload;
            for(let i=0; i<bars.length; i++) {
                if(i >= s && i <= e) bars[i].style.backgroundColor = CONFIG.COLORS.RANGE;
                else bars[i].style.backgroundColor = CONFIG.COLORS.DEFAULT;
            }
            await sleep();
        } 
        else if (type === 'COMPARE') {
            const [i, j] = payload;
            bars[i].style.backgroundColor = CONFIG.COLORS.COMPARE;
            bars[j].style.backgroundColor = CONFIG.COLORS.COMPARE;
            await sleep();
        } 
        else if (type === 'OVERWRITE') {
            const [idx, val] = payload;
            bars[idx].style.height = `${val}px`;
            bars[idx].querySelector('.bar-value').innerText = val;
            bars[idx].style.backgroundColor = CONFIG.COLORS.OVERWRITE;
            await sleep();
        }
    }
    
    for (let bar of bars) {
        bar.style.backgroundColor = CONFIG.COLORS.SORTED;
        await new Promise(res => setTimeout(res, 30));
    }
    stepText.innerText = "Sorted successfully.";
    isSorting = false;
    toggleControls(false);
}

function toggleControls(state) {
    sortBtn.disabled = state;
    resetBtn.disabled = state;
    submitBtn.disabled = state;
    userInput.disabled = state;
}

async function startMergeSort() {
    isSorting = true;
    toggleControls(true);
    animationQueue = [];
    mergeSort([...array], 0, array.length - 1);
    await animate();
}

init();
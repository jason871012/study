let now_number = "&nbsp;";
let topic = ""
let nowstatus = false;

window.onload = function () {
    clicknew();
    CheckBtnStatus();
    ReNewAns();
}

function UpdateAns(num) {
    if (nowstatus) {
        return;
    }
    now_number = now_number.replace("&nbsp;", "")
    if (now_number.length < 4) {
        now_number += num;
        if (num != "&nbsp;") {
            document.getElementById(`num${num}`).disabled = true;
        }
    }
    CheckBtnStatus();
    ReNewAns();
}

function CheckBtnStatus() {
    if (now_number.length > 0 && now_number != "&nbsp;") {
        document.getElementById('del_btn').disabled = false;
    }
    else {
        document.getElementById('del_btn').disabled = true;
    }
    if (now_number.length == 4) {
        document.getElementById('enter_btn').disabled = false;
    }
    else {
        document.getElementById('enter_btn').disabled = true;
    }
}

function ReNewAns() {
    if (now_number == "&nbsp;") {
        document.getElementById('thousand').innerHTML = "&nbsp;";
        document.getElementById('hundred').innerHTML = "&nbsp;";
        document.getElementById('ten').innerHTML = "&nbsp;";
        document.getElementById('one').innerHTML = "&nbsp;";
    }
    else {
        document.getElementById('thousand').innerText = now_number.substring(0, 1);
        document.getElementById('hundred').innerText = now_number.substring(1, 2);
        document.getElementById('ten').innerText = now_number.substring(2, 3);
        document.getElementById('one').innerText = now_number.substring(3, 4);
    }
}

function DelAns() {
    if (now_number != "&nbsp;") {
        let tmp = now_number.slice(-1)
        now_number = now_number.replace(tmp, "")
        if (now_number.length == 0) {
            now_number = "&nbsp;"
        }
        Enabelbtn(tmp);
    }

    CheckBtnStatus();
    ReNewAns();
}

function Enabelbtn(num) {
    document.getElementById(`num${num}`).disabled = false;
}

function clicknew() {
    nowstatus = false;
    const logList = document.getElementById('logList');
    logList.innerHTML = '';
    topic = "";
    now_number = "&nbsp;";
    document.getElementById('reset_btn').disabled = false;
    let digits = [];
    for (let i = 0; i <= 9; i++) {
        digits.push(i);
    }
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    shuffle(digits);
    for (let i = 0; i < 4; i++) {
        topic += digits[i];
    }
    for (let i = 0; i <= 9; i++) {
        Enabelbtn(i);
    }
    CheckBtnStatus();
    ReNewAns();
}
function reset() {
    now_number = "&nbsp;";
    CheckBtnStatus();
    ReNewAns();
    for (let i = 0; i < 10; i++) {
        Enabelbtn(i);
    }
}
function clickenter() {
    const logList = document.getElementById('logList');
    let newOption;
    if (topic == now_number) {
        alert('恭喜答對~~~');
        newOption = new Option('🥳恭喜答對~~~🥳', 'value1');
        document.getElementById('del_btn').disabled = true;
        document.getElementById('enter_btn').disabled = true;
        document.getElementById('reset_btn').disabled = true;
        nowstatus = true;
    }
    else {
        let topic_arr = topic.split('');
        let now_arr = now_number.split('');
        let a = 0;
        let b = 0;
        for (let i = 0; i < 4; i++) {
            if (topic_arr[i] == now_arr[i]) {
                a++;
            }
            else {
                for (let j = 0; j < 4; j++) {
                    if (now_arr[i] == topic_arr[j]) {
                        b++;
                    }
                }
            }
        }
        newOption = new Option(`${now_number}\u00A0\u00A0\u00A0\u00A0${a}A${b}B`);
        for (let i = 0; i < 10; i++) {
            Enabelbtn(i);
        }
        now_number = "&nbsp;";
        CheckBtnStatus();
        ReNewAns();
    }
    logList.add(newOption);

}

function click1() {
    UpdateAns("1");
}
function click2() {
    UpdateAns("2");
}
function click3() {
    UpdateAns("3");
}
function click4() {
    UpdateAns("4");
}
function click5() {
    UpdateAns("5");
}
function click6() {
    UpdateAns("6");
}
function click7() {
    UpdateAns("7");
}
function click8() {
    UpdateAns("8");
}
function click9() {
    UpdateAns("9");
}
function click0() {
    UpdateAns("0");
}

function test() {
    alert(`topic:${topic}\r\nnow_number:${now_number}`)
}
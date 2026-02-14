'use strict'

const title = document.getElementsByTagName('h1')[0];
const buttonPlus = document.querySelector('.screen-btn');
const otherItemsPersent = document.querySelectorAll('.other-items.percent');
const otherItemsNumber = document.querySelectorAll('.other-items.number');
const inputRange = document.querySelector('.rollback input[type="range"]');
const spanRangeValue = document.querySelector('.rollback .range-value');

const startBtn = document.getElementsByClassName('handler_btn')[0]
const resetBtn = document.getElementsByClassName('handler_btn')[1]

const total = document.getElementsByClassName('total-input')[0]
const totalCount = document.getElementsByClassName('total-input')[1]
const totalCountOther = document.getElementsByClassName('total-input')[2]
const fullTotalCount = document.getElementsByClassName('total-input')[3]
const totalCountRollback = document.getElementsByClassName('total-input')[4]
                 
let screens = document.querySelectorAll('.screen');
const appData = {
    title: '', 
    screens: [], 
    screenPrice: 0,
    adaptive: true,
    rollback: 10,
    servicePricesPersent: 0,
    servicePricesNumber: 0,
    fullPrice: 0,
    servicePercentPrice: 0,
    servicesPersent: {},
    servicesNumber: {},
    // init: function() {
    //     appData.addTitle()
     
    //     startBtn.addEventListener('click', appData.start)
    //     buttonPlus.addEventListener('click', appData.addScreenBlock)
    // },

    init: function() {
    appData.addTitle()
 
    startBtn.addEventListener('click', appData.start)
    buttonPlus.addEventListener('click', appData.addScreenBlock)
    appData.setupRangeListener() // Добавьте эту строку
},
    addTitle: function (){
        document.title = title.textContent
       
    },
    start: function() {
    // Проверяем, заполнены ли все экраны
    let screensValid = true;
    
    document.querySelectorAll('.screen').forEach(function(screen) {
        const select = screen.querySelector('select');
        const input = screen.querySelector('input');
        
        // Проверяем, что выбран не пустой option и введено количество
        if (!select.value || !input.value || +input.value <= 0) {
            screensValid = false;
        }
    });
    
    if (!screensValid) {
        alert('Заполните все типы экранов и их количество!');
        return;
    }
    
    appData.addScreens()
    appData.addServisces()
    appData.addPrices();
    console.log(appData)
    appData.showResult()
},
    showResult: function (){
        total.value = appData.screenPrice
        totalCountOther.value = appData.servicePricesPersent + appData.servicePricesNumber
        fullTotalCount.value = appData.fullPrice
        totalCountRollback.value = appData.servicePercentPrice; 
    },
    
    // addScreens: function() {
    //     screens.forEach(function (screen, index, ) {
    //         const select = screen.querySelector('select')
    //         const input = screen.querySelector('input')
    //         const selectName = select.options[select.selectedIndex].textContent

    //         appData.screens.push({
    //             id: index, 
    //             name: selectName, 
    //             price: +select.value * +input.value
    //         })
    //     })
    // },
    //и методе addScreens добавить свойство coun
    addScreens: function() {
    screens.forEach(function (screen, index) {
        const select = screen.querySelector('select')
        const input = screen.querySelector('input')
        const selectName = select.options[select.selectedIndex].textContent

        appData.screens.push({
            id: index, 
            name: selectName, 
            price: +select.value * +input.value,
            count: +input.value // Добавлено свойство count
        })
    })
},

    addServisces: function () {
        otherItemsPersent.forEach(function (item) {
            const check = item.querySelector('input[type=checkbox]')
            const label = item.querySelector('label')
            const input = item.querySelector('input[type=text]')
            if(check.checked) {
            appData.servicesPersent[label.textContent] = +input.value
            }
        })

        otherItemsNumber.forEach(function (item) {
            const check = item.querySelector('input[type=checkbox]')
            const label = item.querySelector('label')
            const input = item.querySelector('input[type=text]')
            if(check.checked) {
            appData.servicesNumber[label.textContent] = +input.value
            }
        })
   
    },

    isString: function(str) {
        return typeof str === 'string' && str.trim().length > 0;
    },
    addScreenBlock: function() {
        const cloneScreen = screens[0].cloneNode(true)
       
        screens[screens.length - 1].after(cloneScreen)

    },
        
    // В методе addPrices посчитать общее количество экранов
    addPrices: function() {
        
        for (let screen of appData.screens) {
            appData.screenPrice += +screen.price
        }
        for (let key in appData.servicesNumber) {
            
            appData.servicePricesNumber += appData.servicesNumber[key]
        }
        for (let key in appData.servicesPersent) {
           
            appData.servicePricesPersent += appData.screenPrice * (appData.servicesPersent[key] / 100);
            
        }
        appData.fullPrice = +appData.screenPrice + appData.servicePricesNumber + appData.servicePricesPersent;
    
    // Перенести его логику в метод addPrices и выводить в поле с подписью "Стоимость с учетом отката":
    appData.servicePercentPrice = appData.fullPrice - (appData.fullPrice * (appData.rollback / 100));
    totalCountRollback.value = appData.servicePercentPrice; // Выводим в поле с подписью "Стоимость с учетом отката"

    },
    
    // getAllServicePrices: function() {
    //     appData.allServicePrices = 0;
    //     for (let key in appData.services) {
    //         appData.allServicePrices += appData.services[key];
    //     }
    // },
    
    getServicePercentPrice: function() {
        appData.servicePercentPrice = appData.fullPrice - (appData.fullPrice * (appData.rollback / 100));
    },
    getRollbackMessage: function(price) {
        if (price >= 30000) {
            return "Даем скидку 10%";
        } else if (price >= 15000 && price < 30000) {
            return "Даем скидку 5%";
        } else if (price >= 0 && price < 15000) {
            return "Скидка не предусмотрена";
        } else {
            return "Что-то пошло не так";
        }
    },
    
    

    logger: function() {
        console.log(appData.fullPrice);
        console.log(appData.servicePercentPrice);
        console.log(appData.screens);
},
}

appData.init();
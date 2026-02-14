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
    
    init: function() {
        appData.addTitle()
        startBtn.addEventListener('click', appData.start)
        buttonPlus.addEventListener('click', appData.addScreenBlock)
        appData.setupRangeListener()
    },
    
    setupRangeListener: function() {
        if (inputRange && spanRangeValue) {
            inputRange.addEventListener('input', function(e) {
                appData.rollback = +e.target.value;
                spanRangeValue.textContent = appData.rollback + '%';
            });
        }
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
    
    addScreens: function() {
        screens.forEach(function (screen, index) {
            const select = screen.querySelector('select')
            const input = screen.querySelector('input')
            const selectName = select.options[select.selectedIndex].textContent

            appData.screens.push({
                id: index, 
                name: selectName, 
                price: +select.value * +input.value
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
        // Обновляем коллекцию screens
        screens = document.querySelectorAll('.screen');
    },
    
    addPrices: function() {
        // Обнуляем значения перед расчетом
        appData.screenPrice = 0;
        appData.servicePricesNumber = 0;
        appData.servicePricesPersent = 0;
        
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
        appData.servicePercentPrice = appData.fullPrice - (appData.fullPrice * (appData.rollback / 100));
    },
    
    getServicePercentPrice: function() {
        appData.servicePercentPrice = appData.fullPrice - (appData.fullPrice * (appData.rollback / 100));
    },

    logger: function() {
        console.log(appData.fullPrice);
        console.log(appData.servicePercentPrice);
        console.log(appData.screens);
    },
}

appData.init();
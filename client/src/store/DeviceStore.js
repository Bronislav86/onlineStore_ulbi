import {makeAutoObservable} from "mobx";

export default class DeviceStore {

    constructor() {

        this._types = [
            // {id: 1, name: "Холодильники"},
            // {id: 2, name: 'Смартфоны'},
            // {id: 3, name: 'Ноутбуки'},
            // {id: 4, name: 'Телевизоры'},
        ];

        this._brands = [
            // {id: 1, name: 'Samsung'},
            // {id: 2, name: 'Apple'},
            // {id: 3, name: 'Whirlpool'},
            // {id: 4, name: 'Xiaomi'},

        ];

        this._devices = [
            // {id: 1, name: '12Pro', price: 100000, rating: 1, img: '...'},
            // {id: 2, name: 'a51', price: 100000, rating: 5, img: '...'},
            // {id: 3, name: 'a515', price: 100000, rating: 6, img: '...'},
            // {id: 4, name: 'notePro', price: 100000, rating: 2, img: '...'},
            // {id: 5, name: 'Atlant', price: 100000, rating: 3, img: '...'},
        ];

        this._selectedType = {};
        this._selectedBrand = {};
        makeAutoObservable(this);
    }

    setTypes(type) {
        this._types = type;
    }

    setBrands(brand) {
        this._brands = brand;
    }

    setDevices(device) {
        this._devices = device;
    }

    setSelectedType(type) {
        this._selectedType = type;
    }

    setSelectedBrand(brand) {
        this._selectedBrand = brand;
    }

    get types() {
        return this._types;
    }

    get brands() {
        return this._brands;
    }

    get devices() {
        return this._devices;
    }

    get selectedType() {
        return this._selectedType;
    }

    get selectedBrand() {
        return this._selectedBrand;
    }
}

//2.19.32
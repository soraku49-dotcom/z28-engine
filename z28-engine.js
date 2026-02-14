// ===============================
// Z-28 Inventory Engine v1.0
// Offline Safe Core
// ===============================

const Z28_STORAGE_KEY = "Z28_DATA_V1";

let Z28_DATA = null;

// ===============================
// INIT SYSTEM
// ===============================
function initZ28() {
    const saved = localStorage.getItem(Z28_STORAGE_KEY);

    if (saved) {
        try {
            Z28_DATA = JSON.parse(saved);
        } catch (error) {
            console.error("Data corrupt. Resetting...");
            createDefaultStructure();
        }
    } else {
        createDefaultStructure();
    }

    saveData();
}

function createDefaultStructure() {
    Z28_DATA = {
        version: "1.0",
        items: [],
        mutations: [],
        settings: {
            lastBackup: null
        }
    };
}

// ===============================
// SAVE SYSTEM
// ===============================
function saveData() {
    localStorage.setItem(Z28_STORAGE_KEY, JSON.stringify(Z28_DATA));
}
// ===============================
// ADD ITEM
// ===============================
function addItem(name, minStock = 0) {

    if (!Z28_DATA) {
        console.error("Engine belum di-init!");
        return false;
    }

    if (!name || name.trim() === "") {
        console.warn("Nama barang kosong!");
        return false;
    }

    name = name.trim();

    // Cek duplikat
    const exists = Z28_DATA.items.find(
        item => item.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
        console.warn("Barang sudah ada!");
        return false;
    }

    const newItem = {
        id: Date.now(),
        name: name,
        stock: 0,
        minStock: minStock,
        createdAt: new Date().toISOString()
    };

    Z28_DATA.items.push(newItem);
    saveData();

    return true;
}



//Storagecontroller
const StorageCtrl = (function () {
    return {
        addtoStorage: function (item) {
            let items;
            if (localStorage.getItem("items") === null) {
                items = [];
                items.push(item);
                localStorage.setItem("items", JSON.stringify(items))
            } else {
                items = JSON.parse(localStorage.getItem("items"));
                items.push(item)
                localStorage.setItem("items", JSON.stringify(items))
            }
        },
        getItemFromStorage: function () {
            let items;
            if (localStorage.getItem("items") === null) {
                items = [];
            } else {
                items = JSON.parse(localStorage.getItem("items"));
            }
            return items;
        },
        removeItemFromLs(id) {
            let items = JSON.parse(localStorage.getItem("items"));
            items.forEach(function (item, index) {
                if (item.id === id) {
                    items.splice(index, 1);
                }
            })
            localStorage.setItem("items", JSON.stringify(items))
        },
        updateInLs: function (updateCurrentItem) {
            let items = JSON.parse(localStorage.getItem("items"));
            items.forEach(function (item, index) {
                if (item.id === updateCurrentItem.id) {
                    items.splice(index, 1, updateCurrentItem)
                }
            })
            localStorage.setItem("items", JSON.stringify(items))

        },
        clearLs: function () {
            localStorage.removeItem("items")
        }
    }
})()


//Itemcontroller
const ItemCtrl = (function () {

    const Item = function (id, name, money) {
        this.id = id;
        this.name = name;
        this.money = money;
    }


    //data structure
    const data = {
        items: StorageCtrl.getItemFromStorage(),
        currentItem: null,
        total: 0,
    }

    return {
        getItems: function () {
            return data.items;
        },
        getTotalAmount: function () {
            let total = 0;
            if (data.items.length > 0) {
                data.items.forEach(function (item) {
                    total += item.money;
                })
            } else {
                return data.total;
            }
            return total;
        },
        itemsFromList: function (name, money) {
            let ID;
            if (data.items.length > 0) {
                ID = data.items[data.items.length - 1].id + 1;
            } else {
                ID = 0;
            }

            money = Number(money);

            const newItem = new Item(ID, name, money)
            data.items.push(newItem);

            return newItem;
        },
        getItemById: function (id) {
            let found = null;
            data.items.forEach(function (item) {
                if (item.id === id) {
                    found = item;
                }
            })
            return found;
        },
        setCurrentItem: function (item) {
            return data.currentItem = item;
        },
        getCurrentItem: function () {
            return data.currentItem;
        },
        removeItem: function (id) {
            const ids = data.items.map(function (item) {
                return item.id;
            })
            const index = ids.indexOf(id);
            data.items.splice(index, 1);
        },
        clearItems: function () {
            data.items = [];
        },
        updateItemFromData: function (name, money) {
            money = parseInt(money)
            let found = null;
            data.items.forEach(function (item) {
                if (item.id === data.currentItem.id) {
                    item.name = name;
                    item.money = money;
                    found = item;
                }
            })
            return found;
        }

    }

})()

//UIcontroller
const UICtrl = (function () {
    return {
        showItemsInUi: function (items) {
            let html = "";
            items.forEach(function (item) {
                html += `
                 <li class="collection-item" id="item-${item.id}">
               <strong>${item.name}</strong> : <em>${item.money} rs</em>

               <a href="#" class="secondary-content">
                <i class="fa-solid fa-pencil edit-item"></i>
               </a>
            </li>
                `
            })
            document.querySelector("#item-list").innerHTML = html;
        },
        showTotalAmount: function (total) {
            document.querySelector(".total-money").innerHTML = total;
        },
        getInputFromUi: function () {
            return {
                name: document.querySelector("#item-name").value,
                money: document.querySelector("#item-money").value
            }
        },
        addItemtoUI: function (item) {
            const li = document.createElement("li");
            li.classList = "collection-item";
            li.id = `item-${item.id}`
            li.innerHTML = `
            <strong>${item.name}</strong> : <em>${item.money} rs</em>

               <a href="#" class="secondary-content">
                <i class="fa-solid fa-pencil edit-item"></i>
               </a>
            `
            document.querySelector(".collection").appendChild(li)
        },
        clearInputFields() {
            document.querySelector("#item-name").value = "";
            document.querySelector("#item-money").value = "";
        },
        clearEditDeleteBtn: function () {
            document.querySelector(".add-btn").style.display = "inline"
            document.querySelector(".update-btn").style.display = "none"
            document.querySelector(".delete-btn").style.display = "none"
            document.querySelector(".back-btn").style.display = "none"
        },
        showEditBtn: function () {
            document.querySelector(".add-btn").style.display = "none"
            document.querySelector(".update-btn").style.display = "inline"
            document.querySelector(".delete-btn").style.display = "inline"
            document.querySelector(".back-btn").style.display = "inline"
        },
        showInputToUi: function () {
            document.querySelector("#item-name").value = ItemCtrl.getCurrentItem().name;
            document.querySelector("#item-money").value = ItemCtrl.getCurrentItem().money;
        },
        removeItemFromUI: function (id) {
            const itemId = `#item-${id}`
            const li = document.querySelectorAll(itemId)
            li.forEach(function (item) {
                item.remove();
            })
        },
        clearAllItemFormList: function () {
            document.querySelector(".collection").innerHTML = "";
        },
        updateItemFormUI: function (items) {
            const li = document.querySelectorAll(".collection-item")
            li.forEach(function (item) {
                const itemid = item.getAttribute("id");
                if (itemid === `item-${items.id}`) {
                    document.querySelector(`#${itemid}`).innerHTML = `
                    <strong>${items.name}</strong> : <em>${items.money} rs</em>

               <a href="#" class="secondary-content">
                <i class="fa-solid fa-pencil edit-item"></i>
               </a>
                    `
                }
            })
        }
    }
})()

//Appcontroller
const AppCtrl = (function () {

    //handling in a all events
    function handelEventListeners() {
        document.querySelector(".add-btn").addEventListener("click", addToItemInList)

        document.querySelector("#item-list").addEventListener("click", backToAddList)

        document.querySelector(".back-btn").addEventListener("click", newListadd)

        document.querySelector(".delete-btn").addEventListener("click", deletItemFromList)

        document.querySelector(".clear-btn").addEventListener("click", clearAllItem)

        document.querySelector(".update-btn").addEventListener("click", updateItem)
    }


    UICtrl.clearEditDeleteBtn()

    //adding a new item in list
    function addToItemInList() {
        let input = UICtrl.getInputFromUi();
        if (input.name === "" || input.money === "") {
            alert("Please fill all the fields")
        } else {
            const newItem = ItemCtrl.itemsFromList(input.name, input.money);

            StorageCtrl.addtoStorage(newItem)
            const total = ItemCtrl.getTotalAmount();
            UICtrl.showTotalAmount(total);
            UICtrl.addItemtoUI(newItem);


            UICtrl.clearInputFields();

        }
    }

    //Get a selected input in field 
    function backToAddList(e) {
        if (e.target.classList.contains("edit-item")) {

            const listId = e.target.parentElement.parentElement.id;
            const getId = listId.split("-")
            const listOrgId = getId[1];
            const Id = parseInt(listOrgId)



            const ItemID = ItemCtrl.getItemById(Id);

            ItemCtrl.setCurrentItem(ItemID)

            UICtrl.showInputToUi()
            UICtrl.showEditBtn()


        }
    }
    //delete itme from list
    function deletItemFromList() {
        const collection_item = ItemCtrl.getCurrentItem();
        ItemCtrl.removeItem(collection_item.id)
        UICtrl.removeItemFromUI(collection_item.id);
        //storage remove
        StorageCtrl.removeItemFromLs(collection_item.id)

        const total = ItemCtrl.getTotalAmount();
        UICtrl.showTotalAmount(total);
        UICtrl.clearEditDeleteBtn()
        UICtrl.clearInputFields()
    }


    //update Items

    function updateItem() {
        const collection_item = UICtrl.getInputFromUi();

        const updateCurrentItem = ItemCtrl.updateItemFromData(collection_item.name, collection_item.money);
        //updateinLocalstorage
        StorageCtrl.updateInLs(updateCurrentItem)

        UICtrl.updateItemFormUI(updateCurrentItem)
        const total = ItemCtrl.getTotalAmount();
        UICtrl.showTotalAmount(total);
        UICtrl.clearEditDeleteBtn()
        UICtrl.clearInputFields()

    }


    //clear all items
    function clearAllItem() {
        ItemCtrl.clearItems();
        UICtrl.clearAllItemFormList();
        //localstorage
        StorageCtrl.clearLs()
        const total = ItemCtrl.getTotalAmount();
        UICtrl.showTotalAmount(total);
    }

    function newListadd() {
        UICtrl.clearEditDeleteBtn();
        UICtrl.clearInputFields();
    }

    return {
        start: function () {
            const items = ItemCtrl.getItems();
            UICtrl.showItemsInUi(items);
            const total = ItemCtrl.getTotalAmount();
            UICtrl.showTotalAmount(total);
            handelEventListeners()
        }
    }
})()

AppCtrl.start();
function Mobile (batteryStatust, draftMessage, incomingMessage ,sendMessages, isOn) {
    this.batteryStatust = batteryStatust; //Trạng thái pin
    this.draftMessage = draftMessage; // tin nahwns đang soạn
    this.incomingMessage = incomingMessage; // tin nhắn đến
    this.sendMessages = sendMessages; // tin nhắn đã gửi
    this.isOn = isOn; // Trạng thái

    this.turnOn = function () //Bật máy
    {
        if (this.batteryStatust > 0)
        {
            this.isOn = true;
        }
        else {
            console.log('hết pin');
        }

    }
    this.turnOff = function () //Tắt máy
    {

        this.isOn = false;
    }

    this.checked = function ()
    {
        if (this.isOn && this.batteryStatust > 0 ) {
            // console.log("máy đã bật");
            return true;
        }
        else {
            // console.log('Máy đang tắt');
            return false;
        }
    }

     this.chargeBattery = function () //sạc pin
     {
         if (this.batteryStatust < 100)
         {
             console.log("Đang sạc");
             this.batteryStatust = 100;
         }
         else
         {
             console.log('Pin đã đầy');
         }
     }

//Soạn tin nhắn
     this.composeMessage = function () {
        if (this.checked() == true )
        {
            this.draftMessage = prompt('soạn tin nhắn');
            console.log(`Tin nhắn đã soan ${this.draftMessage}`);
            this.batteryStatust = this.batteryStatust - 10;
            if (this.batteryStatust <= 0) {
                this.turnOff();
                console.log(this.checked())
            }

        } else {
            console.log('máy chưa bật');
        }
     }

     //Tin nhắn đã gửi
     this.sendMessage = function (obj) {
        if (this.checked() == true )
        {
            if (this.draftMessage !== '')
            {
                obj.incomingMessage.push(this.draftMessage);
                this.batteryStatust = this.batteryStatust - 10;
                this.sendMessages.push(this.draftMessage);
            }
            else {
                console.log('Lỗi')
            }
        }
        else {
            console.log('máy đang tắt');
        }
     }

     this.viewInbox = function ()
     {
         if (this.checked() == true )
         {
             if (this.incomingMessage.length == 0)
             {
                 console.log('Hộp thư trống')
             }
             else {
                 this.incomingMessage.forEach(data => {
                     console.log(data);
                 })
             }

         }
         else {
             console.log('máy đang tắt');
         }

     }


    this.viewSendMessage = function ()
    {
        if (this.checked() == true )
        {
            if (this.sendMessages.length == 0)
            {
                console.log('Hộp thư trống')
            }
            else {
                this.sendMessages.forEach(data => {
                    console.log(data);
                })
            }

        }
        else {
            console.log('máy đang tắt');
        }

    }

}

let ip17prm = new Mobile(50, '', [], [], false);
let ip14pro = new Mobile(20, '', [], [], false);







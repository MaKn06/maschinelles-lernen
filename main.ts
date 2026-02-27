input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    list2[Array_goofy] = 0
    Array_goofy += 1
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    list2[Array_goofy] = 1
    Array_goofy += 1
})
serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    serial.writeNumbers(list2)
})
input.onPinTouchEvent(TouchPin.P3, input.buttonEventDown(), function () {
    basic.showString("hi!")
})
let list2: number[] = []
let Array_goofy = 0
Array_goofy = 0
list2 = [
0,
0,
0,
0,
0,
0
]
basic.forever(function () {
    if (calliBot2.entfernung(C2Einheit.cm) <= 5) {
        calliBot2.motorStop(C2Motor.beide, C2Stop.Bremsen)
        calliBot2.motor(C2Motor.links, C2Dir.vorwaerts, 50)
        basic.pause(1000)
        calliBot2.motorStop(C2Motor.links, C2Stop.Bremsen)
        basic.pause(500)
        calliBot2.motor(C2Motor.rechts, C2Dir.vorwaerts, 50)
        basic.pause(2000)
        calliBot2.motorStop(C2Motor.rechts, C2Stop.Bremsen)
    }
})

def on_button_a():
    global Array_goofy
    list2[Array_goofy] = 0
    Array_goofy += 1
input.on_button_event(Button.A, input.button_event_click(), on_button_a)

def on_button_b():
    global Array_goofy
    list2[Array_goofy] = 1
    Array_goofy += 1
input.on_button_event(Button.B, input.button_event_click(), on_button_b)

def on_data_received():
    serial.write_numbers(list2)
serial.on_data_received(serial.delimiters(Delimiters.NEW_LINE), on_data_received)

list2: List[number] = []
Array_goofy = 0
Array_goofy = 0
list2 = [0, 0, 0, 0, 0, 0]
calliBot2.motor(C2Motor.BEIDE, C2Dir.VORWAERTS, 50)

def on_forever():
    if calliBot2.entfernung(C2Einheit.CM) <= 5:
        calliBot2.motor_stop(C2Motor.BEIDE, C2Stop.BREMSEN)
basic.forever(on_forever)

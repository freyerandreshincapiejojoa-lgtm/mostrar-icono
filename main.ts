input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        . # . # .
        . # . # .
        . . . . .
        . # # # .
        . . # . .
        `)
})
input.onButtonPressed(Button.B, function () {
    music.play(music.stringPlayable("G B C5 A E F D C ", 299), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Ghost)
    basic.pause(5000)
})
basic.showString("pacman")
basic.pause(2000)
basic.showNumber(2025)
basic.forever(function () {
    music.play(music.stringPlayable("C5 A B D A E C - ", 120), music.PlaybackMode.LoopingInBackground)
    basic.showLeds(`
        . . # # .
        # # # # #
        # # . . .
        # # # # #
        . # # # .
        `)
})

// Hammerspoon 2 configuration
//
// This file is loaded on startup, and reloaded whenever you choose "Reload Config"
// from the menu bar icon.
//
// Full API documentation: https://www.hammerspoon.org/2
// You can also browse it locally at any time with: hs.docs.show()
//
// See also:
// - https://www.hammerspoon.org/2/latest/js/getting-started.html
// - https://www.hammerspoon.org/2/latest/js/migration-guide.html

hs.notify.show("Hammerspoon 2", "Config loaded successfully.")

hs.spoons.use("BluetoothAudioKeepAlive", {
	source: "lonkaars/hs2-spoons",
	// path: "~/docs/hs2-spoons/BluetoothAudioKeepAlive.spoon2",
	config: {
		devices: [
			"E8:EC:A3:FF:15:BC", // HiBy W3II
		],
	},
	start: true
})

// Example: bind cmd+alt+h to show a notification.
// Uncomment the lines below and reload your config to try it out.
//
// const helloHotkey = hs.hotkey.bind(["cmd", "alt"], "h", () => {
//   hs.notify.show("Hammerspoon 2", "Hello from your config!")
// })

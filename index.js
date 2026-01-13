const { Client } = require('discord.js-selfbot-v13');
const client = new Client({ checkUpdate: false });

const APPLICATION_ID = '1460731442962235649';

client.on('ready', async () => {
    console.log('------------------------------------------');
    console.log(`✅ Akun Berhasil Login: ${client.user.tag}`);
    console.log(`✅ Status Rich Presence Telah Aktif`);
    console.log('------------------------------------------');
    
    client.user.setPresence({
        activities: [{
            name: "Rebels Always AFK",
            type: "WATCHING",
            application_id: APPLICATION_ID,
            details: "JANGAN DM",
            state: "TIDAK MENERIMA DM APAPUN",
        }],
        status: 'dnd',
    });
});

// Gunakan environment variable untuk token
client.login(process.env.DISCORD_TOKEN);

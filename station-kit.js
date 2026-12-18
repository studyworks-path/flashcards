/*! Station kit: credits, shop and a dress-up paramedic with a vehicle, for Joey McGrath's study apps.
   Drop this file next to index.html and add  <script src="station-kit.js"></script>  before your own script.
   Then:  Station.init({ appId: "ecg", title: "Your station" });   Station.mountHome("#stationSlot");   Station.earn(3);
   Paramedic only. Each appId keeps its own credits and gear in localStorage ("station.<appId>.v1").
   Optional init settings: name (function giving the student's first name, for the station sign), streak (function giving the
   current daily streak, for the whiteboard), streakFreeze: true (sells streak freezes; spend one with Station.useStreakFreeze()),
   badgeHow: { badge_first, badge_ten, badge_weak, badge_all } (how each badge is earned). Unlock a badge with Station.unlock(id).
   Station.avatar(box) gives an SVG of the paramedic's head and shoulders in their current gear.
   charTap: a function run when the student taps their paramedic in the station (for example, to play a sound).
   roles: true adds a Paramedicine / Perioperative choice. Each keeps its own outfit and scene,
   credits and gear are shared, and periop gets a theatre in place of the vehicle. Station.role() and Station.setRole(r).
   Periop can also set up an outdoor theatre at any place to park, with the camel behind the table, the mizmar tune
   and hieroglyph stickers on the operating table.
   A "stationchange" event fires on document whenever the paramedic's look may have changed (and when the station closes).
   Extra items: a pet walrus, a field hockey stick, and a Facial hair section (the kit's two moustaches
   move there from Face so they can be worn with face paint) with stubble, beards, goatee, chops and more.
   Christmas: a giant candy cane, reindeer antlers, elf hat, Rudolph nose, tinsel scarf and a present; fairy lights
   (glow slot, any ride), a wreath on the ambulance grille and a Jingle Bells horn; a Christmas tree for the lounge,
   a garage door with a wreath, a pōhutukawa beach to park at, a reindeer buddy and two festive titles.
   Romania: the Romanian flag, a căciulă, a mărțișor, a tricolour scarf, a covrig, a nai, a brown bear,
   a lynx, a Carpathian shepherd dog, a white stork and a pelican, three places to park and a “Noroc!” title.
   Portugal: the Portuguese flag, a barrete verde, a Portugal scarf, an azulejo shirt, a pastel de nata, a Galo de Barcelos
   and a Portuguese guitar; a Lisbon tram to ride, a tram bell and azulejo stickers; an Iberian lynx, a Portuguese water dog
   and a Barcelos rooster; Lisbon, the Algarve and Belém Tower to park at; an azulejo garage door, a bica, a tray of
   pastéis, and the titles "Força!" and "Bora lá!".
   Queen Ballsey: a mushroom medic pet in camo, with a crowned fly agaric cap, stethoscope and medic bag.
   Egypt: the Egyptian flag, a pharaoh's nemes, a tarboosh, a golden collar, mummy wraps, an ankh and a papyrus scroll;
   a camel ambulance to ride, a mizmar tune and hieroglyph stickers; an Egyptian Mau, a sacred ibis and a scarab beetle;
   the Pyramids of Giza, a felucca on the Nile and Karnak Temple to park at; a hieroglyph garage door, mint tea, a mini
   Sphinx, and the titles "Yalla!" and "Mabrouk!". */
(function () {
"use strict";
const ST_HEAD = "data:image/webp;base64,UklGRiwlAABXRUJQVlA4WAoAAAAQAAAAqQAA0wAAQUxQSNYHAAABsIf9f9q2lmQ7dlxOU6YxHSq34+3g5cOU5TIzMzMzM2a9fA8zdRlv6U5hzLxCVq459vOEZsvS79I/EQFbstWwzb1okK4QeqqEnH4B8p+cKFd2bHzJe4YMxwWNofe8ZGNHpSxyiH1ygWC4eV00tmXn4LTtBvb04M4tsei65rDEwaDE+5OqZqQcV0wZmprsj8cibWx3+FCukm/O7ZSa7OthucNJ1bdeQfEoaAx3OCncFn1oOFch22GwF+npG7ecDEl3Qjxjm2R6SS0TQb4Tu7Va4tjaJLfnQ2f4oSg7Ih/KbJLu+UVrPFtkRc23ia8iY6q/YhVPe6vKq/osPnB7OorudvsDeVS/xZGsKJpz3P7ASD6Vjiiac+RrlERV8SzkoCQqYzTnoNCobFlhVBqljVajcks6ja4DHRe3uN6SmgO9pRjTAqn1l4nMltTaeOKXrRItK6qje2dTDsVMze6NVvO0ZHtoPN2otvGHbq/kKdlo1HIopzX6wK0hjppdqbfhWEeh38ZXZjUGqO17S5vPyXHoVkaaY0/3+Z1cao8N52+AJeerownNyUcWkvu7oZ0PTCTHvmW40oZMJG+X6MjARPJEOsbHDGzBHn8oLfmagTnJFy0nA4OSfxqTkl8am5JfGqOSPxp8Eg5HsjUAJam9J5mlsSpFwpi8Z1VK9rRLpD3jjqxn2Y3FmkUYveMo8XUySc829P5oBSbrWQ8m65kPJunZDybp4QsWm2NjWZ79YAJDeV1ccQCAnSQwxOFov+44QAwJjDPRIA6lVb3pMYxDecMODQY4Su8qicAMENC2rZEIzAACAjNQYMcG2SPWbMvMwLGQAABZSGAlIAsJrAQk0PNKUOB5JSjwGgkrIDnIvQOUg9wzQDnIPQOUg9wrQAn8PxtW9SrAwGsNBwu81sWwlEZe3xr/3y434+tkKKH3v6ZW4mCEPf5wtC3EgwjHGu+LvSqEQYST0i7G2iVigOFXRlK3OFS/MnJS7WsG9CxA9zLGxS3Rh8ftLEBXHYvX/TwxbjkgQl63ZSblgAS35TtMcPkkAgoun5lQYs02DWbA8uKAcqC/eF85BjLEOvuNJQKQicyjH23k3ZVFAMG+/JcWEcpApXcVpKn+Q4WrELBkj4mA+YLj8cYB5qsYlDXcjg3yf6i5XA3AuhrdhIzZUK10kSiS0KBa6WLY3pO0gVrpwlVE+3WoIt1d41BFuksKUqRrQBXp7iQHK9JdbQRVpLt6E0ggeV1cgQgehgDBwxAkuL5zoIS0Ztv/vaH0rvIEeH5X9gJ4fquHEXayp13y9E+aUHmX3xqA8sB9a9D7oxV5/vnN7bcGYP6h0KMD5rrx5GLDFpDA5bc/OmHDCCQs/NhRE0os+cZZC0jg8vte1AGChyc8QPDyhIcHwD3hU1OPducBcE948/RnGoRcwFZy2rPP31CEcwBcyWme+XyTZ4/Ea/6QtGDwhdgzcHm0X4XDex5C4OyZ59KeAPjy1/QzP22c/FzGk3ArfjpsMn6GTz6yvhATAVdy226V7ftRP/zeOgGRobDoG2dNpv3lP3fImBBw4Q1PTqVY/ri07zWVPCJFof69BxnewTz//WVBRI5y829GLHZLoqduKeYIgiu7Y6fC6hL14PvqBUSSgQWfP8lo0WkN/6ZFRkSB5e6/JJmU7Oktt4U4skB8xf07Z1iUtIMfaQog0hQXfOKwxmDGCz9tDiLylFt/dclk7/p+4pZSzgdwpS99YjLFGOb63lwjID8o1LwpMctWjHb080sk5A+lxZ8/rDJVY174VXsB8otyy4/P6gyd4MmHbi7BvgEXb+wZMdm5vV+IVPHIP/LhW5+asFh5W+59R6OI/GSgelPvVIqJNjf44UUS8pdi4zv3zrJgyuGvXB1EflNa9KE+Bkw9+q2WQuw7UHAJ/WarR7/dWsAhBJ/ZytFvt2X68JmtHEm3dJ8a2zdjUdy+ldXosQ/unDIpvWjmhr7ZmmkU2YLXP5c0qCyEZ/Z95Jp0Nqoo1t//wHkKK3pjPP7+JXI6G2VWedMvjquUpbe18w9umh/EiDoKJe1fHZimKoWlHPnFTZUiopFcwfJ3PTui2fSETfZ9vrVEQHQSBxtu++PxOUrElHr+8TcvlTlELQNlXZ/fPaZTkNI2poZ+dEuthBHF5OWFkc1Hpw2/F5nK2SfefU1JANFNLIY7PvrsedXXRZY2tucbN9ZJOWF0i40v/V5iTDN96+kTB357/5LiHJV2MVCyNPLbwaRm+pHG1CeO/vOd15WLHGKEnFh+zet+PziiGoT/pm1Tv3z4X+/rrJF4xBB5KXztq3+86+y0QS7ctvS54YE/vrOrOiggxiiI5Utf8bmHD42qupkisd7QLx974Xv3X1MVFDJHInudooaON/x4+/HRWcM0U7aHvKahJE8l/vCejYvKxHSPTXKBYHjxTe/+4dMHzozN6ulQK2XnSWfbKcs0DVMZP38o/puPvHJFVYHII4aJBbGwcmHnXR/91TP9x8+NTsyoumlkU1dnJ8fOnzwQ3/y5TWuW1BQF8sezGi4EpNKaJe2veNNnfrT5sW27DxzJ4sG925/5y8+/8M67Vi2rDwUDAodgIOYFUSwK1y1Yem332lvvi6R5/50bVrYuX9hQWZqe4zEChZgThEAgIAVLSsvSLC2VJTEQEK4wB8xSjPkcYozR/zuJAFZQOCAwHQAAUGwAnQEqqgDUAD49GopDoiGhFinGJCADxLGAZxsm7d9Hfyn5E+1Jyb4q/DPFvKjHg7gs43pp8WnqM+cfyudTE9Jby57dm9DnRv8dfN/zafIdBLIPaf9gX3P5p/GHtT+aGod4n/L78tOVcAL9gv+j6Nfcr0x+1XsBfln+anxz/sfGA9F9gT83f8L9Vf2i+nX/I/93+u/MD3i/Vn/i9xf+g/3D/l/4T94Pix9mn7mezp+yyUPMt2l7djjPon/r006zy1eqCJZqt2bmvwzm5PFa1CUDd+OiGkqG28RngjrzQdB3b52sPqrF8KK9Kd9Ltjh2COSeJ2nDaOWwIfILdYUqa+knsKF90GapyGlbO1LayaB3zcQIevJTIEMazz5Bky0CxYVoOq8K+J5LG5OpbFwnFFQ1z1QegZy5UbHvP5krXNNfceWv2oFtWe3+dnK3/477N8bbrLB9Urn5YwUEz2Rkivs7oG0PZlIQ4RL3uPldkUJfL2KWtHyxF2oz983E7N7SkJeRTi6R48lZdLJWq0rB1J//0ltu2f0mmV3BF0CROaqSTVnWrjAm6g76gTjF0ngFHuSy7LMeZYIkQo12HQLUAOUQV4MQznyQd9h2gcYNQLO1Djepf1E/0joFUEQaH44I1IPQ6nDT8hiwgSGZJ7GKbob0sG1Pul84Qj3LPJwuz31WBej3DYdmDrqSzxLii/fncO/UiPJCN3J/3GwgbaLlGtbaqQ3YmkplmHPWZCqZEbrbaz06Ebvl5d/7QGZCNcTrVR2OeATJonvC2pavCSrdlkZkWIvmh68RH+xkwBrHrdIuMICowaD35kgv+a9evILmksDywaQSrW13eM85KWaW+U3BloP94npcIlKm/NILWpuaTyOocovsKfNczGE9OKs0M+/OOFXtgcrZ0tOgoMaxqcScn46dgMGRk8QMzhXaHc0eKUNoGBDjlhMrdJQNWlZc97y0HT7XM6eq4n0mAT1CJvmBov3ksaZT265hE/5YWpkJ19ctY+Kd7DbyNZplsasqJM5XhTiSPsrNqpuWhJy/WfpQae/M0nwvEfroULTbKfanBxKmM/oAOfhWG6ZHuIWCeS+bFfCcQLdI7qM/82TPokhQbH/4EpkmKJuitexh5T/crwxbF3I80ldCWEpqYNQ/lMEMtC4WeZm8cgAA/v60IBw6H7Az95cu+LG7zIB9NgtCi6Er4509ZWxcNl0THztKHI+M//dI5Ca+GHw0Gax0bd1yNDj5hzy+BqTdfoTiae6JbKxROXCCDvSlhg/hTfk1oTedu1tn6Ek639h5l288mC/PA70OYE69dj3oc2VoBqKCqFCtQNTy81XQuQLQhVso/6bWDL7lzlYFwGAYPxSYxm7/2TYj1v2D80FXnXeTXmUqIvY+TL7jyxz2e7zKJBo0JYjk947maGcb60r12FBABB4N3eQvMwwXKmL99e5Sux7/n9q55KBzBoxtzvdz5dyhVW9Wq//oVtG+3N9hGkeRhwp3FGh68pWPlBFkg6jrw5IVUgvZPk+3t3pULnIjyt/3/48OLjlLJsvKFwWtxVbppB+VrvL9isg8sopJWqVdPGHmrK0XU91iDR4Dv7Gr0eclvgZqeuCcPgJlM+43LGsEmIbIexUb09n4O5cNR9zOlkT1lwA9nQKZxR8P8JDtrq5DYc7NybucGnkLyEWM0AaWIzjrc4/KV5ZsodqrhusPUtOPw1y/4F7xlUwnCzNie5SJZjdZ0qj6qWPJTloK54EEPVugZgavH5FpceEbf3P72VNZxI4r+EAf+bfR4G58cpDB04tQa/ZvvuEQ2/IQz0vXYJrHNaM+/ie3YnlYs4VE9S8ThTQ/ksryCnqkOnRZCzemOU4fhvu24Zi77yck1pols9Bc6Sjtlx096yxwApB2HdAcCA14l9agXcgH0iD7t9Tw3u9sjNMqGX7IWEH5w9Trnq8PRejm1/h2uBO9kGR1eA/Phqkdbpz6yClRM5JvQrH9B79j+M2x6Ks9ouBdZzrlgfVHkXllxJaSgtWhAUqVJOIv1hAV5uFjF0EaRTg+NymVqofs9kf1doMFRXgkrKWlAhzs6YNXFJp4kvSNSPSxecDouyfQZIZvsiF/97gXUgeoG6vRNAEdhSth19iTG5/uNhT256stcxLH4tiKsFVMjSbhw4mzxbVEEPBv8c93Quu6gLwrpK3ZltvTBgDxPTrqjd6tTVdBW2qLYBVhtnTEelQ8B/6iOIjvE2lfg8SCde/qnqaycfhayWDcLqdCrcCAczrtRIWLGZ0Nlw9tm1v3nkRdp3gppUy5t+ymLOW3xOz9Pj04/NqhP0YNhSTGWr0mS6siSfw867xUALJSst2RmpWE+WIZpgJcRBg2JIlADK9d3fKkXeolwj9vynWcG3MpuoKdRBgwOtFUEwRvaGxjnRxb/MMDegyszVULmsN2toi2wiQAIqwpjWLiOlAHpXs3WBP3M4sTnmi7zr9yLWUvLN9my9h6p4W0t6I8BxY3AAtbJS+BcX2jXV91LJLQ3Sw41XORob4doXGvu9DEbQXCRn49l2LcfSMjzjIHyyZV578GhKVZIbpUnRnywPNHTpY8vmz3dO9vceuB3//ZW+XoZPrkaVan1xBXVMxeHPD/vvkkJcNv36FX/CmzHn4E8iZy+a8VFuFYGcr5JRxz6xwLJJs/4IQDky6IvlkSngLhGWExWgVJxK4DLFp1ID49Ai2rbjNyfDRwQQVW+QmrB3oGGV3W+z4hBzse/hDpnd646x1xTTNVRiq/tom66QQVUGMoJh4f6Sq2JeNIPVIqi5fBi+1aO48lsQDDbg/swnS5RZufwlKxTwdFyV/nQEi77ViMJPG0izNRy0WhDQcRhZ74M7itP7WoncALQK+nSdjWLXOTIU/ZNN4dHSl7Rl7uajxTlEPUv6kwetnLM44ohvOYSe3XIDZtUSP1uLzjdbjhcq7ejFDlCcSr7PtVcyqq9yUCc75Rn30PhOyJVpt7ID17EgGelZ3pVCIhwNdqXa739foHTZElf/uU81vBRrrierc1zZ7/l6u79Q1FNPePp8x4z8hvfND+mu6veuN6+IGiAifv/bKt8okUYYuLHGMIH7dlpELc6bzbXv0mt1xYdbCnpj/Vd4+AMym5SWkRbDrzfRd5mMAmWHg47VafzHzrKJMerksFo7LS54EP+kZ5Xb/x96oSUDiqTMPim+pQi/G4qg3gFbtF5Xc32SanUDpVtvUqAlt2gvJJNRwgr8YGjuw7U17iuq/uEJKh78mvqdaBqq0GTLfxx5PzPqS0q2N8ETPL1AfO/kQfMH6uk+7WBgieRYNDtdBbSNbksMwwuCxvsR7fU+70cGYGKmsO6oJ+e+jzhZnDGPbuli/8c5WIu+Wu6CFraU5y8aOydrynV+yUda2V6rK+r3yLNiezUpIhDTe3IspqA4DwNiFrbK+jHREhW7TOOkg1FLdCjYn64XzNPES1+hxc/HKla1gwafOJ4ViiOq5BZzDvOC6qfv1OhygwYp/hxgAy9oEGJuvVvYYilBN+CfPceIVfi7Nqzd/7bX20tZCFUzB5wVsyfMvy/6cFV8i6QCrCQ1boadR/exnUsvOIl3xyPd9pJKLpKOxinxax067puq5EN0CSMW3jXraKcchZe7NUW9w0ThiBMQzE3PHlurYt2grUGXqCiUD0OYCgxGepqARgqdycHZ3Ic+FwRyltHUsoNDMzWAUaZDWcuzBTeeMuca7lHHvlwMFcH8Yly9JUEdKfCNKFmeicT1wtMaAkwtIup0mGO3iKhX/4E+YSiPHVD1QJCw2ah2diaa9EmJVu41NVgVShGAF9slQZWZHk6/1uGcexnHhLpT8/P2wHROYOlXhxBV5/Wgafz6jYvQ+D+MKGKme9vd6CTeaLhj5JBNZGAKDztjBJw4IKrJfHRuHBxmu/rG4BZmqsZ9fWp39E1E4qDsHturvS5PwLWI60iRiHU/OPZt32GA6mFEdZI6DGhh+lz8eevwwWkKI1hGlPvxrVvJcKnrdygG6GkN/cEtWkOxHiXux+A+vhyGjoYQMyaeWQNL0j/nbArEFIL2i3qFecoMWd5hnJxVk9uzzJww7DVxn2lTvpG0iRGnYUuJ77CffcVxV3F3kmpMqXFuwZXApR25RTIDYWIHxNDz4q/rbsBMnCsYSvlkCz4EzmkGZbA1/m4vmECfftLX2KChwGGFzRP/XPnC2S9jyur991cz+Gt73fvtr2VeUbS8HhmIPBn5ff4AD7Uy61F0/LNdpUuif07QM7j425wSuWKaKBGk2/yY3Rw+RRCt8LtPfPmNI7Qd20u8RNRGLF/jjNukw39q0JVrVQA/C60fkQJs5IeRC6zYT210NuWphtVsu/fA1fuxBFhDdnYC5asDyDaK+LTkMX79JyXjXc/N///YAXqunB6hHnIm7mXfDBrIAVACqdn679cH4gxM6v7xg5SZ2S/PUBvKunfqXilV2F+AM83OKuaIdFMCe1ny2wMPcuEEp5u+2Fp2F0WHaTr44D6G+jpR5pi1HdSNYkDDOYYPZW6KNB7UorlEvcNsFqd2+gCR8b57kMohGLGIDwmvGNH4Dz2bNS81E6uKSegMvF18qRHzA//gU8+XVakEqeXIM3D2YctWl45UFSxiOWytvYm5TTvE0QnOO1NNGcHGEElKSFqiAV7/AnnGW0xXxQYGq0+5mxA4xow62beNjBIxw6Qe/olrvSuot+CsqVuae+dOEGcKYfLlcIo3uXLZla5ThUr1vMKHXXTcJfCqLFgWDQnKK/4uulVihM/Q0jPv6O4OTCrPgH26uczfzP3FRwOTpfbpRzlt9stbO4PA8nZRL2T9jtlC+ZiWAqvS4dY5Ffi06BLaMr9npDD74O3z3/imn9K8k4sCC3/SFLQPRGXZ8r3Ib+jpV9wMRhQmMl29MHpjkXDmLzpbAZc4aNV8iI8aeQMKRxtJUCBNF7lwfg1SB1ZWLbOIcBF2e7VPw4TSWUeGXxns48AUU3Oq08P/V9ADZXjy52IcpLjOqIQ1ILCeL8rpkrHtH60QFJnSDKiczb1xTqRUoEHMZfrBktkUkwZskw5oj506fmxAyNIE2PgsPY3BBS711kU7Z+yV/L9R77CVHMsJ3oUmYdoSpyFpCOd/T154Uw5nf+RL8AQtoVJ9wjVwwuFN/vWIolCF7bS3aRS/VaToW+HGJKQz3dD6UAAs85vwl9N7aBqvf2jZ+F7TfZwB+tPMmdfG4iGVALKR87Ofgcdgm8C2d0ALp/aP2MQis9SnAtgi85ZZWlhWm85yog2nbG+bugyh24qVHA7YKlYtG5z0a3xEcqZ9tbvt+ILAFdttsGTAiFt1cgR7fMnbY6cBwqBahtRYT7PBZRHv9OwOo/d9dZV0d6WPE8dLmenCiJDkOXqU460U0ipLNSIZ3o4flCM107BiLcQRHqh5ITBZxSPAlbvAJS3malXFObAsQ6ngZ9fINl2W55hNaR4kp9sI9Q0ls6KrZQJHYoThG8tvyTf6Strj7ZwgLzpbBE8tz4vP8zHo/7y25UyQcdaxHlU6MEddO7iBfIK+1/mGDu/TYRm5lfusKWXoEm9DAgN4pWt8kWzmPqdbYBZ2/RB12uj9HiTUjdt5ZnenvfMcTv+3hPPR+DHK9/MB0hzp1fK30IOWE3Jj2789ChwAnzF2WjrN7dnWJYOWKOckElDED8M78RmS8RfdNN94V2WYLEMboLFP6CCiNBDd8KYI2wtHjqN9FRgIcjkzD82NfdXwIPvb4J+y+SQDt7Dcwqumzu7HwnK4XyHzRL5Yy9/R7NDmxiKlX7MNvio+YcQqL95Nc0/APPgsZFiFKPcLW1P/AkChMet8mD9iGKhLcQp4EN4+eBMOD3i4hd44WcTNoZK/yqwX13uyCxaoLLX07fctdFoNNSrhDEH+9WhTlyeHCCc3nTUARWLBmy5MDSq+SIuOD25ovv6V0exkHMxxzgSmYX7l5KyZfjR7vX2ARNgPhDdTS/7tbAm/wiroxBS5/8FClvQI0+ht8mWQ9niA42jffnK/16H59jyFjITUQymbZLWXzXAnCknmrTUdclfbmws8d7x8kFMhZxAsz8QWl3RGCzr/WHn6Yv/8kNptARugm4QeAbKmY6OI0CKAzQaawYYcIlmUHpyLbPw5a4WuiO4k5E80+j9/8+hCUAc5nhO7s/LHSA6fD1y7+TB3Jbl3aT5F6maP9mu/LdN2dabyr1TUNtQZ1vOHEki7D6x+jeAxemx4KS2XarkOMZaHTs6oa+YnBXtm0ajs2HPiJ4/1vgjZ2E6dzimSdSXtLnoyS8An35MAErmkS6LuLRz4u44M2hTVG2kuZIBdu1f7qi7xcZeQyAALRK4M7qGbkj//iPcAnB8cfeDiXDw5Vn6aRvk7xU1wiYvmlgSUxdTrIOPenuqstCfbrvzY45C45CuepQbnR/J0Zcfb66IxgO5IfoURW7JwvoLiulrxhnGFVxWK5DbLvTNv07th/quGVWGwCH7GlxXKfurRCprqRZVliXKIy+GE4Qhx6UPY1/zRZbk7hxyJ9C3ncprXKzIsyZNZLCBqVYDzqA1yPbjmxtRIyznpFgYyH5QtFL4zec+oKKXu54aqbKvKpPjuOx6KpkuwLv/+ecx+2n2S0dQd9J9vaW77HE2g+U2ZChw/qojcBo5V5xNSOlO2okS/YXUWbZ08qdFMb4yUT0Zei+9bASEpO820ThIDR0Rs+4ksuCXBxzN6ocIac0KPVOh6/2h6HaJ+3f8O90Qjv1nIQVMk/3cWqo9p3PQf3BfCHLabYcksqHydCO1hh9BOuuAR0qZeI+kPmX3K+C7fxxCRcfyL2gD4Z6A+syP2+LRegN+vM40dxTLk9buSvHAy5JpB+nRU7n8vLTIN4+CbBp4MU4oWPt6JtVErTpopv/lIwAxmTe0qtzACNlVMyCyb/W2ZCrW0lAYGFEnvDM4zI4d28pnasSGkgoB0anLFmSY/0ora/ch0PMVJHnnfrDN46NmouSLpq8pjINNvK9Hl4hXHOhgBGEuagKBRpeO7wFYd9HgcPkz+cgKwXRYiz7eK3wcKJeOxIaXkJD3I/vVjzlpXAke+f7u3k+Y8KvGPT6kCZ0OFfdC7Uqk7dxAIzzNrWj1ZbA7lgu0aMVbB/0xwk7OJI4bGuLfkJtNvM8k1a+bTmf7xidoGnvKdqe+1eCYZjx+QDfUc7uCsCz+g0qSZKXx+CSec+RxkgubWgSUW0Z0jEpJC2PofiNePSiul4LCE0vCIq9BAhz36gefeJUeBiOkK98rLbvhWnOZXMGE7X+tSs89Jk59Eb+siDUBEeH7axHZfXpvcTOHyFTehQKaCF6FR6Op3Mt71vI/Lzs2xo4zFag4uXXsG4Ri48Zr/FKMhFNegSomuTOx7ge5Fg6Ui+kPwZgiQtdwiISKBG5Pgv28ldJqa/lXPp8OZ/eKfkCgq8hhgGZuHeGJDew+k1hDH2djdBhDToof6/E28Ak5GjAV1WidLx+wFJHegQ/wxGt6DIITQCFQjFwSm4JhRBV85vDDJZfyBJ2qDhL5vbSn1TPMyThmNsbIW2t3UPr2d2DZX0XQAr0OlzPftCzuE5j3y+Ek6hJ+zaF7MECFcKfIRjBOjFZoluiiMdYj7ZA/93jpasgBb703Z6mOes04krkcE7dCnWlmEvM6CY+hLvLjQw8Fx3Y+vzKZicdGFYVTee2zLRaCgABf9ksLrH0+D2BfVgUO60JfNNjEVjoVbRpO09zfcyv/PnAhRYaE5RpQpGN/14TYNa6hV7WCQprUMiwr2KGzPUH+RpTwbSAt6Lj90/rQkqvtsSCNZQV3TUE0ihwBKZGIDr+Jh5X9vbQ4yogcAozzdN6R2b1yhuT26Y6aUZBi7K/o3xKIMbp8yism6hGbDVYUDZBJenMutEHcVkY5ZctRByhiEakyZcIYR2WL77GtZ7n+UiJio/UL7dE5+kR9cMBmXRkpwpnqbFWP0u1Y5JUwjUhWAmH8/nqw+OcvI4eTZ/GDa9RApvVKfXPbp/EFhvN26V+QWSuAfI9ibhboemfHzwdMELTND94Jf1fi4TC12my5buCKhaFJkcke5ucFVw91oRuOkRB/NylcHDajGluQh3Yd5vYos1see1y8TRCdG5joy2QHaZi2AaPe2HjTvTYRCWHvWU5wqoNAoj+DaKrCtcG12fkdvWwZEj6++bVLfup6J+Tj1gDrhFuE0asliQwdNqQbTyGeXf4NdugHycrrJs8e6ODKbG+IktM+WQkPmjwzKyWT1jMe7JnXsqnzZiMBZU8XMj4hn2iaWFpKSnaYkElrEA1wTO8uMUQDU2hda+NtQgjbczYH/bFFmyyk3l/jmGJJecoBKb9eAgMzR2IL1KK08OUCA0LrkEP55JyMuT3Qs/G2YSdLdBdbkv8ormAFuN93tAeYif5XkA8d2Sizqegb+u+5DI/4PJ8XxWrd/NYSADjRe1Ql7J/SUM7kfD+ky+f+JkSssPVP4aN5KVB2O+mPhMenUMPEL5Nb1/S+eCa3F3mkG2IlyCllZnOWdMv2oKNhKI9fSausMZ9KP7Nf/Hu5uTirpmeXXdNjg17AcZ1yOEqh3GgnUwP3vhcnPy8citNXEosZieJVHFNLIY4kLSEbmjYKRNERMGfuMZjg7reuhlCVgA77FIlmwe1plUP7m5abGzHLYqRsarJMvNIwfusFb0IYljsNWdjaEsD5oPz2l4+s8VbBwxSHfp/IJQaAEKhFcjFpgmge9usB+7+suPuVv0/6a956w/00YC6KPyWAaFjtekxeIA7tuGb6asIn5kdcAYG18B0kIhaCDkw3HnqY5JE2XgkBIokR7ox+WeEctXSNsgWGYqUn1QtxSMaaAhh4whK+2LElDQWj/I9cBlSLBIUJY4OuVAftD/FG/LfDqgatlBoKJUQ4BCWIguEtTIj8W6b4mtF9OyqL06586djYnc859+pdwsetpXiMf20y/veRjw8RpfDlKbTwObrLOwgijoTYGInxl9KtzYCN8Pe6eQPbXzRsoU787Gu5KmYDcH4D7qtFPRn4VVkgPwPdo4KyqePo1P///IfmtJ+1KCQLmqmhmrA7fDASwZ3GsO6PE1vaig4FD6PSY8qpkd2VoAgYK2K2VDnui/ElgxvtJK37ecPlzw4T/O+Bmy47SnLvpGEctxKnwd56lxPBH7MRtl/PlI5WY85xkDE+Jqa1kftbIxXgizbysJoxSj0QbQsS2fuX4foX0jaY+IF3mk2U4RlF1MjLu2qfrdvWy/4dvgjfCKhi41qpY6/Vs4/8X/pSwONETqcrq49sRfKVfYOxMz6cko/mSqPBECG7ZcnT5sacn44uyb94K41JtxOe197IlfbxPPemJt9w/9mCqJ2c7G4tbY/CuEWDGJrjM6ZLYdCL1RIggDBt5gKlQ41r5G5MGRR5mhcQYoY4o9DMHdj2DUdCf/UgQ5j4nCmeJ+w0vKP0zb3SbUBisaAvsySAlPSuQBW8vb4j8Z2Gx5LZPnqCUo1KnnkTTDm5aX5+Abm6ACVFSqjHQXhp/CB/uqfhd7wSIcXxoHbEVeZZYaiJkCKxK+fWHd/YK8cqV2S8u1KJk3L/BetHVyMOdo5XlH6rKy1XNPmEFGRllh5QQ43EBg7pragnIAt5L/spA9pF4KsCD9Etnh4jXc6OrVmPALCyClH2pAeuWIff6FY9ci2KrRmz4qFzy4lchSUIoL5zceRf/cvQWzS6EH4404aAlt0Rk1i2whgE2N3xksYIiVA7wm61IKrbCWvwcXWOnDngvkZ75As3olnYN5U5QAAhdtOu/etlcbcIbfeEQb7gOL8gNPoR1eM25I4kADFFGlInITmmh2umy50rhwYJ/fnmW1p7TT2sOIxx9++Ey1LDZBqCOKlaEm5FQLJ4qNY0MGOTBd/Dgjx7dyHPEuBh2Ui/ktr789pyhO5/djEz5weaBCpUjHvyyyJRDOSeTwKNJyrzzEWR0Fd0YRv/QOMCZRLWgAAAAA=";
const KIT_CSS = "#stkRoot { --stk-surface: var(--surface, #ffffff); --stk-ink: var(--ink, #1d1b24); --stk-muted: var(--muted, #6b6878); --stk-line: var(--line, #e3e0ea); --stk-paper: var(--paper, #f7f5fb); --stk-accent: var(--haem, #5b2ea6); --stk-gold: #e3b21b; --stk-ok: #1f7a4d; --stk-ok-bg: #e9f6ef; font-family: inherit; }\n.stk-home { --stk-surface: var(--surface, #ffffff); --stk-ink: var(--ink, #1d1b24); --stk-muted: var(--muted, #6b6878); --stk-line: var(--line, #e3e0ea); --stk-accent: var(--haem, #5b2ea6); --stk-gold: #e3b21b; }\n.stk-home .coin, #stkRoot .coin { width: 1.15em; height: 1.15em; flex: none; display: inline-block; vertical-align: -0.2em; }\n.stk-pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 11px 4px 7px; border-radius: 999px; background: #fff7d6; border: 1.5px solid #e9c650; color: #3a2c05; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.stk-home { display: block; overflow: hidden; border-radius: 18px; background: var(--stk-surface); border: 1.5px solid var(--stk-line); color: var(--stk-ink); }\n.stk-home button { font: inherit; cursor: pointer; }\n.stk-hscene { display: block; width: 100%; aspect-ratio: 2 / 1; padding: 0; margin: 0; border: 0; border-radius: 0; background: #dfe3ea; color-scheme: only light; }\n.stk-hscene[hidden] { display: none; }\n.stk-hscene svg { width: 100%; height: 100%; display: block; }\n.stk-hbar { display: flex; align-items: center; gap: 8px; padding: 8px 10px 8px 6px; }\n.stk-hopen { flex: 1; min-width: 0; display: grid; gap: 1px; padding: 4px 8px; border: 0; background: transparent; text-align: left; color: var(--stk-ink); }\n.stk-htitle { font-weight: 700; font-size: 1.05rem; }\n.stk-htitle::after { content: \" \\203A\"; color: var(--stk-accent); }\n.stk-hnote { font-size: 0.82rem; color: var(--stk-muted); line-height: 1.3; }\n.stk-home.collapsed .stk-hnote { display: none; }\n.stk-hhide { flex: none; padding: 6px 12px; font-size: 0.85rem; border-radius: 999px; border: 1.5px solid var(--stk-line); background: var(--stk-surface); color: var(--stk-ink); }\nhtml.stk-lock, html.stk-lock body { overflow: hidden; }\n.stk-overlay { position: fixed; inset: 0; z-index: 9000; overflow-y: auto; -webkit-overflow-scrolling: touch; background: var(--stk-paper); color: var(--stk-ink); }\n.stk-overlay[hidden] { display: none; }\n.stk-overlay button { font: inherit; cursor: pointer; color: var(--stk-ink); }\n.stk-wrap { max-width: 760px; margin: 0 auto; padding: 14px 18px 40px; display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); }\n.stk-overlay.buying .stk-wrap { padding-bottom: 190px; }\n.stk-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; position: sticky; top: 0; z-index: 6; margin: -14px -18px 0; padding: 14px 18px 10px; background: var(--stk-paper); box-shadow: 0 1px 0 var(--stk-line); }\n.stk-back { padding: 9px 14px; border-radius: 12px; border: 1.5px solid var(--stk-line); background: var(--stk-surface); font-weight: 700; }\n.stk-title { margin: 0; font-size: 1.5rem; line-height: 1.15; }\n.stk-stage { border-radius: 18px; overflow: hidden; border: 1.5px solid var(--stk-line); aspect-ratio: 5 / 3; background: #dfe3ea; color-scheme: only light; }\n.stk-stage svg { width: 100%; height: 100%; display: block; }\n.stk-tabs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 14px; background: var(--stk-surface); border: 1.5px solid var(--stk-line); }\n.stk-tabs .stk-tab { padding: 9px 2px; border: 0; border-radius: 10px; background: transparent; color: var(--stk-muted) !important; font-weight: 700; font-size: clamp(.7rem, 3.4vw, 1rem); letter-spacing: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }\n.stk-tab[aria-selected=\"true\"] { background: var(--stk-accent); color: #fff !important; }\n.stk-slot { margin: 8px 0 0; display: flex; align-items: center; gap: 10px; font-size: 1.1rem; }\n.stk-slot::after { content: \"\"; flex: 1; height: 1.5px; background: var(--stk-line); }\n.stk-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 8px; }\n.stk-item { display: grid; gap: 3px; justify-items: center; align-content: start; padding: 8px 6px 9px; border-radius: 14px; background: var(--stk-surface); border: 1.5px solid var(--stk-line); text-align: center; font-weight: 400; }\n.stk-item:hover { border-color: var(--stk-accent); }\n.stk-pv { width: 100%; aspect-ratio: 1 / 1; display: grid; place-items: center; border-radius: 10px; background: #eef0f4; overflow: hidden; color-scheme: only light; }\n.stk-pv.full { aspect-ratio: 5 / 3; }\n.stk-pv svg { width: 100%; height: 100%; display: block; }\n.stk-pv svg * { animation: none !important; }\n.stk-name { font-size: 0.8rem; font-weight: 700; line-height: 1.2; }\n.stk-tag { display: inline-flex; align-items: center; gap: 4px; font-size: 0.76rem; color: var(--stk-muted); font-variant-numeric: tabular-nums; }\n.stk-item.dear .stk-pv { opacity: 0.75; }\n.stk-item.owned .stk-tag { color: var(--stk-ok); }\n.stk-item.wearing { border-color: var(--stk-ok); background: var(--stk-ok-bg); }\n.stk-item.wearing .stk-tag { color: var(--stk-ok); font-weight: 700; }\n.stk-item.trying { border-color: var(--stk-gold); box-shadow: 0 0 0 2px var(--stk-gold); }\n.stk-how { border-radius: 14px; background: var(--stk-surface); border: 1.5px solid var(--stk-line); }\n.stk-how > summary { padding: 12px 14px; font-weight: 700; cursor: pointer; }\n.stk-how p { margin: 0; padding: 0 16px 12px; font-size: 0.88rem; color: var(--stk-muted); }\n.stk-buy { position: fixed; left: 50%; bottom: 12px; z-index: 9001; transform: translateX(-50%); width: min(724px, calc(100% - 24px)); display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 6px 12px; align-items: center; padding: 10px; border-radius: 18px; background: var(--stk-surface); border: 2px solid var(--stk-gold); box-shadow: 0 14px 40px rgba(0, 0, 0, .25); }\n.stk-buy[hidden] { display: none; }\n.stk-bpv { grid-row: 1 / 3; height: 118px; max-width: 46vw; border-radius: 12px; overflow: hidden; display: block; color-scheme: only light; }\n.stk-bpv svg { width: 100%; height: 100%; display: block; }\n.stk-bname { margin: 0; font-weight: 700; font-size: 1.05rem; line-height: 1.2; }\n.stk-bprice { display: inline-flex; align-items: center; gap: 5px; font-weight: 700; font-size: 0.92rem; }\n.stk-bnote { margin: 2px 0 0; font-size: 0.8rem; color: var(--stk-muted); line-height: 1.3; }\n.stk-bact { display: flex; gap: 6px; flex-wrap: wrap; align-self: end; }\n.stk-bact button { padding: 9px 12px; font-size: 0.9rem; border-radius: 12px; border: 1.5px solid var(--stk-line); background: var(--stk-surface); font-weight: 700; }\n.stk-bact .stk-primary { flex: 1 1 auto; background: var(--stk-accent); border-color: var(--stk-accent); color: #fff !important; }\n.stk-bact button:disabled { opacity: 0.6; cursor: not-allowed; }\n.stk-pop { position: fixed; top: 14px; left: 50%; z-index: 9100; display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px 6px 8px; border-radius: 999px; background: #fff7d1; color: #5b4204; border: 2px solid #e3b21b; font-weight: 700; font-size: 1.05rem; font-variant-numeric: tabular-nums; box-shadow: 0 8px 22px rgba(201, 154, 22, 0.35); pointer-events: none; opacity: 0; transform: translate(-50%, -16px); }\n.stk-pop .coin { width: 1.4em; height: 1.4em; }\n.stk-pop.show { animation: stkPop 1.5s cubic-bezier(.2,.9,.3,1.2) forwards; }\n@keyframes stkPop { 0% { opacity: 0; transform: translate(-50%, -16px) scale(.8); } 15% { opacity: 1; transform: translate(-50%, 0) scale(1.08); } 25% { transform: translate(-50%, 0) scale(1); } 75% { opacity: 1; transform: translate(-50%, 0); } 100% { opacity: 0; transform: translate(-50%, -10px); } }\n.stk-toast { position: fixed; left: 50%; top: 64px; z-index: 9200; transform: translate(-50%, -12px); max-width: min(520px, calc(100% - 32px)); padding: 11px 16px; border-radius: 14px; background: #1d1b24; color: #fff; font-size: 0.92rem; opacity: 0; pointer-events: none; transition: opacity .25s, transform .25s; }\n.stk-toast.show { opacity: 1; transform: translate(-50%, 0); }\n/* scene animation */\n.st-bob { animation: stBob 2.6s ease-in-out infinite; }\n@keyframes stBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }\n.st-lb.a { animation: stBlink 0.9s steps(1) infinite; }\n.st-lb.b { animation: stBlink 0.9s steps(1) -0.45s infinite; }\n@keyframes stBlink { 0% { opacity: 1; } 50% { opacity: 0.25; } }\n.st-glow { animation: stGlow 2s ease-in-out infinite; }\n@keyframes stGlow { 0%, 100% { opacity: 0.55; } 50% { opacity: 0.95; } }\n.st-snow { animation: stSnow 6s linear infinite; }\n@keyframes stSnow { 0% { transform: translateY(-30px); opacity: 0; } 10% { opacity: 1; } 100% { transform: translateY(90px); opacity: 0; } }\n.st-tail { transform-box: fill-box; transform-origin: 0% 100%; animation: stWag 0.8s ease-in-out infinite alternate; }\n@keyframes stWag { from { transform: rotate(-8deg); } to { transform: rotate(10deg); } }\n.st-cape { transform-box: fill-box; transform-origin: 50% 0%; animation: stCape 2.6s ease-in-out infinite; }\n@keyframes stCape { 0%, 100% { transform: skewX(0deg); } 50% { transform: skewX(-4deg); } }\n.st-flag { transform-box: fill-box; transform-origin: 0% 50%; animation: stWave 2.2s ease-in-out infinite; }\n@keyframes stWave { 0%, 100% { transform: skewY(0deg) scaleX(1); } 50% { transform: skewY(-3deg) scaleX(.96); } }\n.st-rotor { transform-box: fill-box; transform-origin: 50% 50%; animation: stRotor 0.28s linear infinite alternate; }\n@keyframes stRotor { from { transform: scaleX(1); } to { transform: scaleX(0.25); } }\n.st-trotor { transform-box: fill-box; transform-origin: 50% 50%; animation: stRotor 0.2s linear infinite alternate; }\n.st-prop { transform-box: fill-box; transform-origin: 50% 50%; animation: stProp 0.2s linear infinite alternate; }\n@keyframes stProp { from { transform: scaleY(1); } to { transform: scaleY(0.2); } }\n.st-fly { animation: stFly 3s ease-in-out infinite; }\n@keyframes stFly { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(3px, -4px); } }\n.st-rain { animation: stRain .7s linear infinite; }\n@keyframes stRain { from { transform: translate(4px, -26px); } to { transform: translate(-4px, 26px); } }\n.stk-hrank { font-size: 0.8rem; font-weight: 800; line-height: 1.2; }\n.stk-rank { display: inline-block; margin: -4px 0 0; padding: 3px 12px; border-radius: 999px; color: #fff; font-weight: 800; font-size: 0.88rem; }\n.stk-note { margin: 4px 0 0; font-size: 0.86rem; color: var(--stk-muted); }\n.stk-plate { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 8px; font-size: 0.9rem; }\n.stk-plate input { font: inherit; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; width: 9ch; padding: 6px 8px; border-radius: 8px; border: 2px solid #222; background: #fff; color: #111; }\n.stk-item.locked .stk-pv { filter: grayscale(1); opacity: .55; }\n.stk-stage { cursor: pointer; }\n.st-tap { transform-box: fill-box; transform-origin: 50% 90%; }\n.st-tap.talk { animation: stTalk .6s ease; }\n@keyframes stTalk { 0%, 100% { transform: rotate(0) scale(1); } 25% { transform: rotate(-5deg) scale(1.05); } 55% { transform: rotate(4deg) scale(1.03); } }\n@media (prefers-reduced-motion: reduce) {\n  .st-tap.talk, .st-rain, .st-bob, .st-lb, .st-glow, .st-snow, .st-tail, .st-cape, .st-flag, .st-rotor, .st-trotor, .st-prop, .st-fly { animation: none !important; }\n  .stk-pop.show { animation: none; opacity: 1; transform: translate(-50%, 0); }\n  .stk-toast { transition: none; }\n}\n";
/* ---------- station art: the paramedic, the ambulance and the scene ----------
   Everything is drawn as SVG strings. The paramedic is drawn in its own box (0-200 wide,
   about 440 tall, head at the top) and the scene is 400 x 240 with the ground at y 222. */
const SKIN = "#f1b08f", SKIN_D = "#d98f70";
const RAINBOW6 = ["#e8423f", "#f39a1e", "#f6d31c", "#3fae4f", "#2f7fd8", "#8a4bd0"];

function stSleeves(col, long, w) {
  const lx = long ? 35 : 45, ly = long ? 292 : 262, rx = long ? 165 : 155;
  return '<path d="M52 222 L' + lx + ' ' + ly + 'M148 222 L' + rx + ' ' + ly + '" stroke="' + col + '" stroke-width="' + (w || 30) + '" stroke-linecap="round" fill="none"/>';
}
const TORSO = "M74 198 Q100 208 126 198 L150 210 Q161 217 159 232 L155 324 Q100 332 45 324 L41 232 Q39 217 50 210 Z";
function stTorso(col, extra) { return '<path d="' + TORSO + '" fill="' + col + '"/>' + (extra || ""); }
const CREW = '<path d="M76 199 Q100 214 124 199" stroke="rgba(0,0,0,.35)" stroke-width="5" fill="none" stroke-linecap="round"/>';
function vNeck(skin) { return '<path d="M80 199 L100 236 L120 199 Z" fill="' + (skin || SKIN) + '"/>'; }
function rainbowHeart(cx, cy, s) {
  let out = "";
  RAINBOW6.forEach((c, i) => {
    const k = s * (1 - i * 0.14);
    out += '<path transform="translate(' + cx + ' ' + cy + ') scale(' + k + ')" d="M0 14 C-22 0 -26 -14 -14 -20 C-7 -23 -2 -19 0 -14 C2 -19 7 -23 14 -20 C26 -14 22 0 0 14 Z" fill="' + c + '"/>';
  });
  return out + '<path transform="translate(' + cx + ' ' + cy + ') scale(' + (s * 0.22) + ')" d="M0 14 C-22 0 -26 -14 -14 -20 C-7 -23 -2 -19 0 -14 C2 -19 7 -23 14 -20 C26 -14 22 0 0 14 Z" fill="#1f1f24"/>';
}
function bootShape(fill, top) {
  const t = top || 394;
  return '<path d="M60 ' + t + ' H98 V432 H46 Q37 432 40 423 Q43 414 60 410 Z" fill="' + fill + '"/>' +
         '<path d="M140 ' + t + ' H102 V432 H154 Q163 432 160 423 Q157 414 140 410 Z" fill="' + fill + '"/>';
}
function soles(col) { return '<rect x="38" y="429" width="61" height="9" rx="3" fill="' + col + '"/><rect x="101" y="429" width="61" height="9" rx="3" fill="' + col + '"/>'; }
function laceMarks(cols, y0) {
  // three crossed pairs on each boot, plus a little bow on top
  const y = y0 || 399;
  let s = "";
  [[66, 92], [108, 134]].forEach(([a, b]) => {
    for (let k = 0; k < 3; k++) {
      const yy = y + k * 9;
      s += '<path d="M' + a + ' ' + yy + ' L' + b + ' ' + (yy + 7) + '" stroke="' + cols[(k * 2) % cols.length] + '" stroke-width="4.6" stroke-linecap="round"/>';
      s += '<path d="M' + a + ' ' + (yy + 7) + ' L' + b + ' ' + yy + '" stroke="' + cols[(k * 2 + 1) % cols.length] + '" stroke-width="4.6" stroke-linecap="round"/>';
    }
    const m = (a + b) / 2;
    s += '<path d="M' + m + ' ' + (y - 3) + ' q-14 -12 -15 0 q1 8 15 0 q14 -8 15 0 q-1 12 -15 0" fill="none" stroke="' + cols[0] + '" stroke-width="4" stroke-linejoin="round"/>';
    s += '<path d="M' + m + ' ' + (y - 3) + ' l-7 11 M' + m + ' ' + (y - 3) + ' l7 11" stroke="' + cols[cols.length - 1] + '" stroke-width="4" stroke-linecap="round"/>';
  });
  return s;
}

/* Items. slot: where it goes. price 0 = everyone has it. need: true if the slot can't be empty. */
const ST_SLOTS = {
  hair: { label: "Hair", tab: "para" }, hat: { label: "Hats", tab: "para" }, eyes: { label: "Glasses", tab: "para" }, mask: { label: "Masks", tab: "para" }, top: { label: "Tops", tab: "para", need: true },
  legs: { label: "Pants", tab: "para", need: true }, feet: { label: "Shoes", tab: "para", need: true }, laces: { label: "Laces", tab: "para", need: true },
  neck: { label: "Neck", tab: "para" }, hand: { label: "In hand", tab: "para" }, gloves: { label: "Gloves", tab: "para" }, taonga: { label: "Taonga", tab: "para" }, music: { label: "Music", tab: "para" }, back: { label: "On the back", tab: "para" },
  vehicle: { label: "Ride", periopLabel: "Behind the table", tab: "amb", need: true }, livery: { label: "Paint", tab: "amb", need: true }, lights: { label: "Light bar", tab: "amb", need: true }, wheels: { label: "Wheels", tab: "amb", need: true },
  decal: { label: "Stickers", periopLabel: "Table stickers", tab: "amb" }, roof: { label: "On the roof", tab: "amb" }, glow: { label: "Underglow", tab: "amb" },
  tlight: { label: "Theatre light", tab: "theatre", need: true }, ttable: { label: "Operating table", tab: "theatre", need: true }, tmon: { label: "Monitor", tab: "theatre", need: true },
  tpatient: { label: "On the table", tab: "theatre" }, twall: { label: "On the walls", tab: "theatre" },
  flag: { label: "Flags", tab: "amb" },
  bg: { label: "Where you're parked", periopLabel: "Where your theatre is", tab: "scene", need: true }, buddy: { label: "Station buddy", periopLabel: "Theatre buddy", tab: "scene" },
  bird: { label: "Native birds", tab: "scene" }
};

const ST_ITEMS = [
  /* hats */
  { id: "cap", slot: "hat", name: "Crew cap", price: 60, svg: '<path d="M37 50 Q38 -6 99 -9 Q160 -6 163 50 Z" fill="#1e4d3a"/><path d="M99 -9 V44" stroke="#163b2c" stroke-width="3"/><circle cx="99" cy="-7" r="5" fill="#163b2c"/><path d="M33 47 Q99 30 167 47 Q174 60 152 62 Q99 50 48 62 Q26 60 33 47 Z" fill="#163b2c"/>' },
  { id: "beanie", slot: "hat", name: "Rainbow beanie", price: 90, svg: () => {
      let s = '<g clip-path="url(#stBeanieClip)">';
      RAINBOW6.forEach((c, i) => { s += '<rect x="30" y="' + (-18 + i * 13) + '" width="140" height="13" fill="' + c + '"/>'; });
      return s + '</g><rect x="31" y="40" width="138" height="22" rx="9" fill="#2b2b33"/><path d="M42 44 V58 M54 44 V58 M66 44 V58 M78 44 V58 M90 44 V58 M102 44 V58 M114 44 V58 M126 44 V58 M138 44 V58 M150 44 V58" stroke="#44444f" stroke-width="3"/><circle cx="99" cy="-22" r="15" fill="#fff"/><circle cx="93" cy="-26" r="5" fill="#f0f0f0"/>'; } },
  { id: "party", slot: "hat", name: "Party hat", price: 80, svg: '<g transform="rotate(-10 100 10)"><path d="M66 18 L100 -64 L134 18 Z" fill="#ff5fa2"/><path d="M78 -10 L122 -10 M86 -32 L114 -32 M72 6 L128 6" stroke="#ffd23f" stroke-width="6"/><circle cx="100" cy="-66" r="11" fill="#38c6f4"/><path d="M66 18 Q100 26 134 18" stroke="#c43c7c" stroke-width="4" fill="none"/></g>' },
  { id: "bucket", slot: "hat", name: "Bucket hat", price: 120, svg: '<path d="M44 44 Q46 -10 100 -12 Q154 -10 156 44 Z" fill="#f2c14e"/><path d="M20 56 Q32 34 46 38 L154 38 Q168 34 180 56 Q100 70 20 56 Z" fill="#e3aa2e"/><path d="M46 38 Q100 46 154 38" stroke="#b9821a" stroke-width="4" fill="none"/><circle cx="70" cy="12" r="5" fill="#e8423f"/><circle cx="118" cy="2" r="5" fill="#2f7fd8"/><circle cx="135" cy="22" r="5" fill="#3fae4f"/><circle cx="92" cy="22" r="5" fill="#8a4bd0"/>' },
  { id: "santa", slot: "hat", name: "Santa hat", price: 150, svg: '<path d="M36 50 Q52 -36 120 -38 Q172 -36 192 30 L172 40 Q160 2 140 -2 Q160 20 164 50 Z" fill="#d7263d"/><circle cx="186" cy="40" r="15" fill="#fff"/><rect x="28" y="32" width="144" height="28" rx="14" fill="#fff"/><circle cx="50" cy="46" r="3" fill="#e6e6e6"/><circle cx="90" cy="42" r="3" fill="#e6e6e6"/><circle cx="130" cy="48" r="3" fill="#e6e6e6"/>' },
  { id: "helmet", slot: "hat", name: "Rescue helmet", price: 220, svg: '<path d="M32 56 Q30 -16 100 -18 Q170 -16 168 56 Z" fill="#e03a2f"/><path d="M100 -18 Q96 20 100 54" stroke="#b02a22" stroke-width="10" fill="none"/><path d="M26 54 H174 Q178 64 168 66 H32 Q22 64 26 54 Z" fill="#b02a22"/><rect x="58" y="18" width="22" height="8" rx="2" fill="#e6f05a"/><rect x="120" y="18" width="22" height="8" rx="2" fill="#e6f05a"/><path d="M48 8 Q60 -8 78 -12" stroke="#ff8a80" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>' },
  { id: "cowboy", slot: "hat", name: "Cowboy hat", price: 200, svg: '<path d="M58 40 Q56 -30 82 -26 Q100 -16 118 -26 Q144 -30 142 40 Z" fill="#a0673a"/><path d="M58 22 H142 V36 H58 Z" fill="#5b3a20"/><path d="M4 30 Q20 54 100 54 Q180 54 196 30 Q190 58 160 64 Q100 74 40 64 Q10 58 4 30 Z" fill="#8a552c"/>' },
  { id: "crown", slot: "hat", name: "Crown", price: 400, svg: '<path d="M46 40 L42 -14 L70 10 L84 -30 L100 4 L116 -30 L130 10 L158 -14 L154 40 Z" fill="url(#stGold)" stroke="#b07d0c" stroke-width="3" stroke-linejoin="round"/><rect x="44" y="28" width="112" height="14" rx="4" fill="#d9a514"/><circle cx="72" cy="35" r="5" fill="#e8423f"/><circle cx="100" cy="35" r="6" fill="#2f7fd8"/><circle cx="128" cy="35" r="5" fill="#3fae4f"/><circle cx="84" cy="-30" r="5" fill="#fff6c2"/><circle cx="116" cy="-30" r="5" fill="#fff6c2"/>' },
  { id: "theatrecap", slot: "hat", name: "Theatre cap", price: 0, svg: '<path d="M34 56 Q32 -12 100 -14 Q168 -12 166 56 Q100 40 34 56 Z" fill="#8ec1e8"/><path d="M34 56 Q100 40 166 56" stroke="#6aa3d4" stroke-width="5" fill="none"/><path d="M164 40 Q182 44 184 60 M164 44 Q178 54 172 66" stroke="#8ec1e8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M60 10 Q70 0 86 -4" stroke="#b9dbf4" stroke-width="4" fill="none" stroke-linecap="round"/>' },
  { id: "heartcap", slot: "hat", name: "Heart scrub cap", price: 80, svg: () => {
      let h = "";
      [[56, 30], [84, 8], [116, 4], [144, 26], [100, 32], [70, -2], [130, -6]].forEach(([x, y]) => { h += '<path transform="translate(' + x + ' ' + y + ') scale(.32)" d="M0 14 C-22 0 -26 -14 -14 -20 C-7 -23 -2 -19 0 -14 C2 -19 7 -23 14 -20 C26 -14 22 0 0 14 Z" fill="#ff4f93"/>'; });
      return '<path d="M34 56 Q32 -12 100 -14 Q168 -12 166 56 Q100 40 34 56 Z" fill="#ffd9e8"/>' + h + '<path d="M34 56 Q100 40 166 56" stroke="#f3a3c4" stroke-width="5" fill="none"/><path d="M164 40 Q182 44 184 60 M164 44 Q178 54 172 66" stroke="#ffd9e8" stroke-width="5" fill="none" stroke-linecap="round"/>';
    } },
  { id: "rainbowcap", slot: "hat", name: "Rainbow scrub cap", price: 100, svg: () => {
      let st = '<g clip-path="url(#stRcapClip)">';
      RAINBOW6.forEach((c, i) => { st += '<rect x="30" y="' + (-16 + i * 12) + '" width="140" height="12" fill="' + c + '"/>'; });
      return st + '</g><path d="M34 56 Q100 40 166 56" stroke="#5a2f9c" stroke-width="5" fill="none"/><path d="M164 40 Q182 44 184 60 M164 44 Q178 54 172 66" stroke="#8a4bd0" stroke-width="5" fill="none" stroke-linecap="round"/>';
    } },
  /* glasses */
  { id: "sunnies", slot: "eyes", name: "Sunnies", price: 80, svg: '<rect x="46" y="76" width="48" height="30" rx="9" fill="#141418"/><rect x="106" y="75" width="48" height="30" rx="9" fill="#141418"/><path d="M94 86 Q100 80 106 86" stroke="#141418" stroke-width="5" fill="none"/><path d="M46 84 L30 80 M154 84 L170 80" stroke="#141418" stroke-width="5"/><path d="M54 82 L66 82 M114 81 L126 81" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>' },
  { id: "aviators", slot: "eyes", name: "Aviators", price: 150, svg: '<path d="M46 78 H94 Q96 104 74 108 Q48 108 46 78 Z" fill="url(#stLens)" stroke="#c99a16" stroke-width="3"/><path d="M106 78 H154 Q152 108 126 108 Q104 104 106 78 Z" fill="url(#stLens)" stroke="#c99a16" stroke-width="3"/><path d="M94 80 Q100 74 106 80 M94 78 H106" stroke="#c99a16" stroke-width="3" fill="none"/><path d="M46 80 L30 78 M154 80 L170 78" stroke="#c99a16" stroke-width="3"/>' },
  { id: "hearts", slot: "eyes", name: "Heart glasses", price: 120, svg: '<path transform="translate(70 96) scale(1.25)" d="M0 14 C-22 0 -26 -14 -14 -20 C-7 -23 -2 -19 0 -14 C2 -19 7 -23 14 -20 C26 -14 22 0 0 14 Z" fill="#ff4f93" stroke="#c4205f" stroke-width="2"/><path transform="translate(130 95) scale(1.25)" d="M0 14 C-22 0 -26 -14 -14 -20 C-7 -23 -2 -19 0 -14 C2 -19 7 -23 14 -20 C26 -14 22 0 0 14 Z" fill="#ff4f93" stroke="#c4205f" stroke-width="2"/><path d="M94 84 Q100 78 106 84" stroke="#c4205f" stroke-width="4" fill="none"/><path d="M42 84 L28 80 M158 84 L172 80" stroke="#c4205f" stroke-width="4"/>' },
  { id: "patch", slot: "eyes", name: "Eye patch", price: 90, svg: '<path d="M86 80 Q120 58 166 50 M54 96 Q42 100 34 108" stroke="#141418" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 82 Q70 72 92 80 Q96 100 82 110 Q66 116 54 106 Q46 96 50 82 Z" fill="#141418"/><path d="M58 86 Q68 82 78 84" stroke="#3a3a44" stroke-width="3" fill="none" stroke-linecap="round"/>' },
  { id: "loupes", slot: "eyes", name: "Surgical loupes", price: 200, svg: '<rect x="48" y="78" width="44" height="26" rx="8" fill="none" stroke="#141418" stroke-width="5"/><rect x="108" y="77" width="44" height="26" rx="8" fill="none" stroke="#141418" stroke-width="5"/><path d="M92 86 Q100 80 108 86 M48 84 L30 80 M152 84 L170 80" stroke="#141418" stroke-width="5" fill="none"/><rect x="60" y="80" width="20" height="26" rx="5" fill="#3a3d45"/><rect x="120" y="79" width="20" height="26" rx="5" fill="#3a3d45"/><circle cx="70" cy="99" r="7" fill="#7fd3ff" stroke="#1d1d22" stroke-width="2"/><circle cx="130" cy="98" r="7" fill="#7fd3ff" stroke="#1d1d22" stroke-width="2"/>' },
  { id: "safety", slot: "eyes", name: "Safety specs", price: 60, svg: '<path d="M40 76 Q100 66 160 76 Q162 100 140 106 Q118 108 104 96 Q100 92 96 96 Q82 108 60 106 Q38 100 40 76 Z" fill="#f7e86a" fill-opacity=".42" stroke="#d9b400" stroke-width="3"/><path d="M50 82 L62 80" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' },
  /* masks */
  { id: "surgmask", slot: "mask", name: "Surgical mask", price: 0, svg: '<path d="M50 124 Q100 112 150 124 L146 166 Q100 186 54 166 Z" fill="#a9d1ef"/><path d="M54 136 Q100 126 146 136 M54 148 Q100 140 146 148 M56 160 Q100 154 144 160" stroke="#86b8de" stroke-width="2.5" fill="none"/><path d="M50 126 Q30 112 32 96 M150 126 Q170 112 168 96 M54 164 Q34 150 30 128 M146 164 Q166 150 170 128" stroke="#e8eef3" stroke-width="2.5" fill="none"/>' },
  { id: "n95", slot: "mask", name: "N95 mask", price: 40, svg: '<path d="M54 128 Q100 100 146 128 Q150 160 100 182 Q50 160 54 128 Z" fill="#f4f4f0" stroke="#d6d6cf" stroke-width="2"/><path d="M100 108 Q98 150 100 182" stroke="#d6d6cf" stroke-width="2" fill="none"/><path d="M56 128 Q30 112 32 92 M144 128 Q170 112 168 92" stroke="#2f7fd8" stroke-width="3" fill="none"/>' },
  { id: "rainbowmask", slot: "mask", name: "Rainbow mask", price: 70, svg: () => {
      let st = '<g clip-path="url(#stRmaskClip)">';
      RAINBOW6.forEach((c, i) => { st += '<rect x="44" y="' + (112 + i * 12) + '" width="112" height="12" fill="' + c + '"/>'; });
      return st + '</g><path d="M50 126 Q30 112 32 96 M150 126 Q170 112 168 96 M54 164 Q34 150 30 128 M146 164 Q166 150 170 128" stroke="#e8eef3" stroke-width="2.5" fill="none"/>';
    } },
  /* tops */
  { id: "tee", slot: "top", name: "Black tee", price: 0, svg: stSleeves("#1f1f24") + stTorso("#1f1f24", CREW) },
  { id: "polo", slot: "top", name: "Student polo", price: 40, svg: stSleeves("#24406b") + stTorso("#24406b", '<path d="M80 198 L100 228 L120 198 L112 196 L100 214 L88 196 Z" fill="#1a3052"/><path d="M76 197 L90 214 L100 202 Z M124 197 L110 214 L100 202 Z" fill="#2e5288"/><circle cx="100" cy="222" r="2.5" fill="#fff"/><rect x="118" y="238" width="22" height="12" rx="2" fill="#fff" opacity=".9"/>') },
  { id: "theatrescrubs", slot: "top", name: "Theatre scrubs", price: 0, svg: stSleeves("#3f72b4") + stTorso("#3f72b4", vNeck() + '<path d="M80 199 L100 236 L120 199" stroke="#2f5c97" stroke-width="4" fill="none"/><rect x="118" y="248" width="24" height="20" rx="3" fill="#3767a5"/><path d="M124 246 V256" stroke="#e03a2f" stroke-width="3"/>') },
  { id: "gown", slot: "top", name: "Surgical gown", price: 150, svg: stSleeves("#8ec1e8", true, 34) + '<path d="M38 284 L34 296 M162 284 L166 296" stroke="#e8eef3" stroke-width="12"/>' + '<path d="M70 198 Q100 206 130 198 L156 212 Q164 220 162 236 L160 350 Q100 360 40 350 L38 236 Q36 220 44 212 Z" fill="#8ec1e8"/><path d="M74 198 Q100 214 126 198" stroke="#6aa3d4" stroke-width="6" fill="none"/><path d="M60 300 Q100 306 140 300" stroke="#6aa3d4" stroke-width="3" fill="none"/><path d="M70 230 L66 340 M130 230 L134 340" stroke="#7fb3dc" stroke-width="2" fill="none"/>' },
  { id: "leadapron", slot: "top", name: "Lead apron", price: 200, svg: stSleeves("#3f72b4") + stTorso("#3f72b4", vNeck()) + '<path d="M58 206 L142 206 L150 232 L146 330 Q100 340 54 330 L50 232 Z" fill="#7b4bc9"/><path d="M74 198 Q100 212 126 198 L126 212 Q100 222 74 212 Z" fill="#6a3bb4"/><rect x="70" y="262" width="60" height="5" rx="2" fill="#5e2fa6"/><path d="M58 206 L50 232 M142 206 L150 232" stroke="#5e2fa6" stroke-width="3"/><circle cx="66" cy="226" r="5" fill="#ffd23f"/>' },
  { id: "uniform", slot: "top", name: "Paramedic shirt", price: 150, svg: stSleeves("#1e4d3a") + stTorso("#1e4d3a", '<path d="M82 198 L100 222 L118 198" stroke="#163b2c" stroke-width="5" fill="none"/><path d="M100 222 V322" stroke="#163b2c" stroke-width="3"/><rect x="43" y="258" width="114" height="10" fill="#cfd6d9"/><rect x="43" y="256" width="114" height="3" fill="#d8f02c"/><rect x="43" y="267" width="114" height="3" fill="#d8f02c"/><rect x="52" y="208" width="28" height="9" rx="2" transform="rotate(18 66 212)" fill="#10261c"/><rect x="120" y="208" width="28" height="9" rx="2" transform="rotate(-18 134 212)" fill="#10261c"/><path d="M58 210 L74 215 M126 215 L142 210" stroke="#f2f2f2" stroke-width="2.5"/><rect x="58" y="230" width="28" height="12" rx="2" fill="#fff"/><path d="M62 236 H82" stroke="#1e4d3a" stroke-width="2"/><rect x="116" y="228" width="26" height="22" rx="3" fill="#18402f"/>') },
  { id: "hivis", slot: "top", name: "Hi-vis jacket", price: 250, svg: stSleeves("#d8f02c", true, 32) + '<path d="M44 280 L38 284 M156 280 L162 284" stroke="#cfd6d9" stroke-width="10"/>' + stTorso("#d8f02c", '<path d="M50 210 L74 198 Q100 208 126 198 L150 210 L156 240 Q100 250 44 240 Z" fill="#1e4d3a"/><path d="M82 198 L100 218 L118 198" stroke="#163b2c" stroke-width="6" fill="none"/><rect x="43" y="268" width="114" height="11" fill="#cfd6d9"/><rect x="45" y="298" width="111" height="11" fill="#cfd6d9"/><path d="M100 218 V326" stroke="#9aaa1d" stroke-width="3"/>') },
  { id: "scrubs", slot: "top", name: "Scrubs", price: 120, svg: stSleeves("#2a9d9f") + stTorso("#2a9d9f", vNeck() + '<path d="M80 199 L100 236 L120 199" stroke="#1f7b7d" stroke-width="4" fill="none"/><rect x="58" y="250" width="26" height="22" rx="3" fill="#25898b"/><path d="M64 248 V258 M70 248 V258" stroke="#1d1d1d" stroke-width="3"/>') },
  { id: "rainbowtee", slot: "top", name: "Rainbow heart tee", price: 180, svg: stSleeves("#1f1f24") + stTorso("#1f1f24", CREW + rainbowHeart(100, 272, 1.55)) },
  { id: "hawaiian", slot: "top", name: "Hawaiian shirt", price: 200, svg: () => {
      let dots = "";
      [[60, 240], [92, 262], [130, 236], [70, 294], [118, 290], [146, 306], [52, 316], [100, 312]].forEach(([x, y], i) => {
        dots += '<g transform="translate(' + x + ' ' + y + ') rotate(' + (i * 40) + ')"><ellipse rx="10" ry="4" fill="#fff6d6"/><ellipse rx="4" ry="10" fill="#fff6d6"/><circle r="3" fill="#e8423f"/></g>';
        dots += '<path transform="translate(' + (x + 14) + ' ' + (y - 8) + ') rotate(' + (i * 25) + ')" d="M0 0 Q10 -8 20 0 Q10 8 0 0 Z" fill="#2e9b55"/>';
      });
      return stSleeves("#f08a24") + stTorso("#f08a24", '<g clip-path="url(#stHawClip)">' + dots + '</g>' + vNeck() + '<path d="M80 199 L100 236 L94 199 Z M120 199 L100 236 L106 199 Z" fill="#d46f12"/><path d="M100 236 V322" stroke="#d46f12" stroke-width="3"/>');
    } },
  { id: "xmas", slot: "top", name: "Christmas jumper", price: 180, svg: stSleeves("#c8253a", true, 32) + stTorso("#c8253a", '<path d="M42 262 L54 252 L66 262 L78 252 L90 262 L102 252 L114 262 L126 252 L138 262 L150 252 L158 260" stroke="#fff" stroke-width="5" fill="none"/><path d="M42 300 L54 290 L66 300 L78 290 L90 300 L102 290 L114 300 L126 290 L138 300 L150 290 L158 298" stroke="#2e9b55" stroke-width="5" fill="none"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M100 220 V240 M90 230 H110 M93 223 L107 237 M107 223 L93 237"/></g><path d="M78 199 Q100 212 122 199" stroke="#fff" stroke-width="6" fill="none"/><path d="M38 286 L36 292 M162 286 L164 292" stroke="#fff" stroke-width="10"/>') },
  { id: "hero", slot: "top", name: "Superhero suit", price: 450, svg: stSleeves("#2557d6", true, 32) + '<path d="M38 286 L34 296 M162 286 L166 296" stroke="#e03a2f" stroke-width="14"/>' + stTorso("#2557d6", '<path d="M70 236 L130 236 L126 280 Q100 298 74 280 Z" fill="#ffd23f" stroke="#e03a2f" stroke-width="4"/><path d="M78 260 H90 L95 248 L102 274 L108 254 L112 260 H122" stroke="#e03a2f" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><rect x="44" y="306" width="112" height="14" fill="#e03a2f"/><rect x="92" y="304" width="16" height="18" rx="3" fill="#ffd23f"/>') },
  { id: "tux", slot: "top", name: "Tuxedo", price: 400, svg: stSleeves("#17171c", true, 32) + '<path d="M38 286 L36 292 M162 286 L164 292" stroke="#fff" stroke-width="10"/>' + stTorso("#17171c", '<path d="M80 199 L100 300 L120 199 Z" fill="#fff"/><path d="M80 199 L100 300 L86 200 Z" fill="#2a2a33"/><path d="M80 199 L72 214 L96 286 Z M120 199 L128 214 L104 286 Z" fill="#26262e"/><path d="M86 204 L100 212 L86 220 Z M114 204 L100 212 L114 220 Z" fill="#d7263d"/><circle cx="100" cy="212" r="4" fill="#a81d30"/><circle cx="100" cy="240" r="2.5" fill="#17171c"/><circle cx="100" cy="258" r="2.5" fill="#17171c"/>') },
  /* pants */
  { id: "trousers", slot: "legs", name: "Black trousers", price: 0, svg: '<path d="M56 312 H144 L141 412 H104 L100 352 L96 412 H59 Z" fill="#26262c"/><rect x="56" y="312" width="88" height="10" fill="#18181c"/>' },
  { id: "scrubpants", slot: "legs", name: "Scrub pants", price: 0, svg: '<path d="M56 312 H144 L141 412 H104 L100 352 L96 412 H59 Z" fill="#3f72b4"/><path d="M100 314 V328" stroke="#2f5c97" stroke-width="3"/><path d="M90 316 Q100 324 110 316" stroke="#f4f4f0" stroke-width="3" fill="none"/>' },
  { id: "cargo", slot: "legs", name: "Uniform cargos", price: 100, svg: '<path d="M56 312 H144 L141 412 H104 L100 352 L96 412 H59 Z" fill="#1e4d3a"/><rect x="56" y="312" width="88" height="10" fill="#163b2c"/><rect x="60" y="356" width="24" height="26" rx="3" fill="#18402f"/><rect x="116" y="356" width="24" height="26" rx="3" fill="#18402f"/><rect x="58" y="396" width="38" height="6" fill="#cfd6d9"/><rect x="104" y="396" width="38" height="6" fill="#cfd6d9"/>' },
  { id: "jeans", slot: "legs", name: "Jeans", price: 80, svg: '<path d="M56 312 H144 L141 412 H104 L100 352 L96 412 H59 Z" fill="#3a5f9e"/><rect x="56" y="312" width="88" height="10" fill="#2f4f86"/><path d="M78 412 V360 M122 412 V360" stroke="#5a7fbe" stroke-width="2" stroke-dasharray="4 4"/><rect x="96" y="314" width="8" height="6" fill="#d9a514"/>' },
  { id: "boardies", slot: "legs", name: "Boardies", price: 150, svg: () => '<path d="M60 360 H97 L96 412 H62 Z M103 360 H140 L138 412 H104 Z" fill="' + SKIN + '"/><path d="M56 312 H144 L143 366 H103 L100 348 L97 366 H57 Z" fill="#17a2b8"/><path d="M60 330 Q80 320 98 336 Q116 350 140 334" stroke="#ffd23f" stroke-width="6" fill="none"/><path d="M58 352 Q74 344 92 356 M108 356 Q124 346 142 354" stroke="#ff5fa2" stroke-width="5" fill="none"/><rect x="56" y="312" width="88" height="8" fill="#12808f"/>' },
  /* shoes */
  { id: "boots", slot: "feet", name: "Black boots", price: 0, laces: true, svg: bootShape("#2a2a30") + soles("#111114") },
  { id: "sneakers", slot: "feet", name: "Sneakers", price: 100, laces: true, lacesY: 406, svg: bootShape("#f4f4f6", 400) + '<path d="M48 424 Q70 414 96 420 M104 420 Q130 414 152 424" stroke="#2f7fd8" stroke-width="5" fill="none" stroke-linecap="round"/>' + soles("#e03a2f") },
  { id: "gumboots", slot: "feet", name: "Gumboots", price: 90, svg: '<path d="M58 362 H98 V432 H48 Q38 432 41 423 Q44 414 58 410 Z M142 362 H102 V432 H152 Q162 432 159 423 Q156 414 142 410 Z" fill="#1b1d1f"/><rect x="56" y="360" width="44" height="9" rx="2" fill="#3a3d40"/><rect x="100" y="360" width="44" height="9" rx="2" fill="#3a3d40"/>' + soles("#0d0e0f") },
  { id: "jandals", slot: "feet", name: "Jandals", price: 70, svg: () => '<rect x="62" y="406" width="34" height="20" fill="' + SKIN + '"/><rect x="104" y="406" width="34" height="20" fill="' + SKIN + '"/><ellipse cx="72" cy="428" rx="24" ry="7" fill="' + SKIN + '"/><ellipse cx="128" cy="428" rx="24" ry="7" fill="' + SKIN + '"/><rect x="42" y="432" width="58" height="6" rx="3" fill="#2f7fd8"/><rect x="100" y="432" width="58" height="6" rx="3" fill="#2f7fd8"/><path d="M58 426 L76 418 L94 426 M106 426 L124 418 L142 426" stroke="#e03a2f" stroke-width="4" fill="none" stroke-linejoin="round"/>' },
  { id: "clogs", slot: "feet", name: "Theatre clogs", price: 0, svg: '<path d="M58 402 H98 V432 H46 Q35 432 38 420 Q42 402 58 402 Z M142 402 H102 V432 H154 Q165 432 162 420 Q158 402 142 402 Z" fill="#2d3b55"/><g fill="#1b2638"><circle cx="54" cy="414" r="2.6"/><circle cx="64" cy="410" r="2.6"/><circle cx="74" cy="412" r="2.6"/><circle cx="146" cy="414" r="2.6"/><circle cx="136" cy="410" r="2.6"/><circle cx="126" cy="412" r="2.6"/></g>' + soles("#1b2638") },
  { id: "rainbowclogs", slot: "feet", name: "Rainbow clogs", price: 120, svg: '<path d="M58 402 H98 V432 H46 Q35 432 38 420 Q42 402 58 402 Z M142 402 H102 V432 H154 Q165 432 162 420 Q158 402 142 402 Z" fill="url(#stRainbowH)"/><g fill="rgba(0,0,0,.25)"><circle cx="54" cy="414" r="2.6"/><circle cx="64" cy="410" r="2.6"/><circle cx="74" cy="412" r="2.6"/><circle cx="146" cy="414" r="2.6"/><circle cx="136" cy="410" r="2.6"/><circle cx="126" cy="412" r="2.6"/></g>' + soles("#f4f4f6") },
  { id: "shoecovers", slot: "feet", name: "Shoe covers", price: 30, svg: '<path d="M56 398 Q78 392 100 398 L100 434 H44 Q30 434 34 420 Q38 400 56 398 Z M144 398 Q122 392 100 398 L100 434 H156 Q170 434 166 420 Q162 400 144 398 Z" fill="#8ec1e8"/><path d="M58 404 Q78 398 98 404 M102 404 Q122 398 142 404" stroke="#6aa3d4" stroke-width="3" fill="none"/><path d="M100 398 V434" stroke="#6aa3d4" stroke-width="2"/>' },
  { id: "goldboots", slot: "feet", name: "Gold boots", price: 350, laces: true, svg: bootShape("url(#stGold)") + soles("#8a6508") },
  /* laces */
  { id: "blacklaces", slot: "laces", name: "Black laces", price: 0, svg: (f) => laceMarks(["#0e0e10"], f && f.lacesY) },
  { id: "rainbowlaces", slot: "laces", name: "Rainbow laces", price: 50, svg: (f) => laceMarks(RAINBOW6, f && f.lacesY) },
  { id: "neonlaces", slot: "laces", name: "Neon laces", price: 30, svg: (f) => laceMarks(["#7dff3a"], f && f.lacesY) },
  { id: "goldlaces", slot: "laces", name: "Gold laces", price: 150, svg: (f) => laceMarks(["#f6c90e", "#d9a514"], f && f.lacesY) },
  /* neck */
  { id: "steth", slot: "neck", name: "Stethoscope", price: 60, svg: '<path d="M80 200 Q60 236 84 258" stroke="#2c2c34" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M120 200 Q144 238 114 264 Q100 276 100 292" stroke="#2c2c34" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="84" cy="259" r="3.5" fill="#b9bfc6"/><circle cx="100" cy="300" r="10" fill="#b9bfc6" stroke="#8a9099" stroke-width="3"/><circle cx="100" cy="300" r="4" fill="#8a9099"/>' },
  { id: "goldsteth", slot: "neck", name: "Gold stethoscope", price: 300, svg: '<path d="M80 200 Q60 236 84 258" stroke="#d9a514" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M120 200 Q144 238 114 264 Q100 276 100 292" stroke="#d9a514" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="84" cy="259" r="3.5" fill="#fff1a8"/><circle cx="100" cy="300" r="11" fill="url(#stGold)" stroke="#a87a0a" stroke-width="3"/><circle cx="96" cy="296" r="3" fill="#fff6c2"/>' },
  { id: "lanyard", slot: "neck", name: "ID lanyard", price: 40, svg: '<path d="M82 200 L95 270 M118 200 L105 270" stroke="#c93d73" stroke-width="5" stroke-linecap="round"/><rect x="85" y="268" width="30" height="36" rx="4" fill="#fff" stroke="#c9c9d3" stroke-width="2"/><rect x="90" y="274" width="12" height="13" rx="2" fill="#f1b08f"/><path d="M90 294 H110 M90 299 H104" stroke="#4a2c82" stroke-width="2.5"/>' },
  { id: "bowtie", slot: "neck", name: "Bow tie", price: 80, svg: '<path d="M78 202 L100 212 L78 224 Z M122 202 L100 212 L122 224 Z" fill="#8a4bd0"/><circle cx="100" cy="212" r="6" fill="#6a33a8"/><circle cx="86" cy="210" r="2" fill="#fff" opacity=".6"/><circle cx="114" cy="216" r="2" fill="#fff" opacity=".6"/>' },
  { id: "binoculars", slot: "neck", name: "Binoculars", price: 120, svg: '<path d="M80 202 Q78 232 86 250 M120 202 Q122 232 114 250" stroke="#5a3d22" stroke-width="3" fill="none"/><rect x="80" y="248" width="18" height="34" rx="6" fill="#3d4a36"/><rect x="102" y="248" width="18" height="34" rx="6" fill="#3d4a36"/><rect x="95" y="254" width="10" height="12" rx="2" fill="#2a3326"/><rect x="82" y="256" width="14" height="10" fill="#2a3326"/><rect x="104" y="256" width="14" height="10" fill="#2a3326"/><circle cx="89" cy="280" r="7" fill="#1b1f1a"/><circle cx="111" cy="280" r="7" fill="#1b1f1a"/><circle cx="87" cy="278" r="2.4" fill="#7fd3ff" opacity=".8"/><circle cx="109" cy="278" r="2.4" fill="#7fd3ff" opacity=".8"/>' },
  { id: "medal", slot: "neck", name: "Gold medal", price: 250, svg: '<path d="M80 200 L98 266 L104 266 L120 200 L110 200 L101 250 L90 200 Z" fill="#2f7fd8"/><circle cx="101" cy="282" r="18" fill="url(#stGold)" stroke="#a87a0a" stroke-width="3"/><path d="M101 270 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1 z" fill="#fff3b0"/>' },
  /* in hand (right hand is at 167, 306) */
  { id: "torch", slot: "hand", name: "Pen torch", price: 40, svg: '<rect x="163" y="270" width="9" height="40" rx="3" transform="rotate(28 167 300)" fill="#c7ccd2" stroke="#8a9099" stroke-width="2"/><circle cx="183" cy="268" r="10" fill="#fff6a8" opacity=".75"/><circle cx="182" cy="270" r="4" fill="#fffbe0"/>' },
  { id: "coffee", slot: "hand", name: "Coffee", price: 50, svg: '<path d="M152 282 H184 L180 326 H156 Z" fill="#fff"/><rect x="149" y="276" width="38" height="9" rx="3" fill="#4a2c82"/><rect x="154" y="296" width="28" height="14" fill="#c99a5a"/><path d="M162 270 q-4 -8 2 -14 M172 270 q-4 -8 2 -14" stroke="#c9c9d3" stroke-width="3" fill="none" stroke-linecap="round"/>' },
  { id: "clipboard", slot: "hand", name: "Clipboard", price: 60, svg: '<rect x="156" y="262" width="44" height="58" rx="4" fill="#b07a45"/><rect x="161" y="270" width="34" height="46" fill="#fff"/><rect x="168" y="258" width="20" height="10" rx="3" fill="#b9bfc6"/><path d="M166 280 H190 M166 288 H190 M166 296 H184 M166 304 H190" stroke="#9aa0aa" stroke-width="2"/><path d="M168 280 l3 3 5 -6" stroke="#1f7a4d" stroke-width="2.5" fill="none"/>' },
  { id: "shears", slot: "hand", name: "Trauma shears", price: 70, svg: '<g transform="rotate(-35 167 306)"><path d="M164 300 L168 248 L174 250 L172 300 Z" fill="#c7ccd2" stroke="#8a9099" stroke-width="1.5"/><path d="M160 302 L150 252 L156 250 L168 300 Z" fill="#dde1e5" stroke="#8a9099" stroke-width="1.5"/><ellipse cx="160" cy="316" rx="9" ry="13" fill="none" stroke="#2f7fd8" stroke-width="6"/><ellipse cx="178" cy="314" rx="9" ry="13" fill="none" stroke="#2f7fd8" stroke-width="6"/></g>' },
  { id: "bat", slot: "hand", name: "Cricket bat", price: 180, svg: '<g transform="rotate(-18 167 306)"><rect x="162" y="282" width="10" height="44" rx="4" fill="#2b2b33"/><path d="M162 288 H172 M162 296 H172 M162 304 H172 M162 312 H172" stroke="#44444f" stroke-width="2"/><rect x="155" y="324" width="24" height="108" rx="6" fill="#ecd39b" stroke="#c9a868" stroke-width="2"/><path d="M167 330 V424" stroke="#d9bb7c" stroke-width="3"/><rect x="155" y="336" width="24" height="8" fill="#e03a2f" opacity=".75"/></g>', behind: false },
  { id: "surfboard", slot: "hand", name: "Surfboard", price: 300, behind: true, svg: '<path d="M198 148 C215 190 223 252 221 322 C219 392 211 426 198 432 C185 426 177 392 175 322 C173 252 181 190 198 148 Z" fill="#fbfbf7" stroke="#8fa3b3" stroke-width="2.5"/><g clip-path="url(#stSurfClip)"><rect x="170" y="148" width="60" height="40" fill="#ffd23f"/><rect x="170" y="186" width="60" height="6" fill="#ff8f3d"/><rect x="170" y="300" width="60" height="26" fill="#17a2b8"/><rect x="170" y="330" width="60" height="7" fill="#ff5fa2"/></g><path d="M198 152 V428" stroke="#b07a45" stroke-width="1.6"/><path d="M184 214 Q182 260 184 300" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>' },
  { id: "forceps", slot: "hand", name: "Forceps", price: 60, svg: '<g transform="rotate(-30 167 306)"><path d="M163 300 L160 236 L164 236 L168 300 Z M171 300 L176 236 L180 236 L175 300 Z" fill="#c7ccd2" stroke="#8a9099" stroke-width="1.2"/><circle cx="160" cy="318" r="8" fill="none" stroke="#b9bfc6" stroke-width="4"/><circle cx="178" cy="318" r="8" fill="none" stroke="#b9bfc6" stroke-width="4"/></g>' },
  { id: "tray", slot: "hand", name: "Instrument tray", price: 120, svg: '<path d="M132 296 H206 L200 312 H138 Z" fill="#c7ccd2" stroke="#8a9099" stroke-width="2"/><path d="M142 296 L150 276 M156 296 L160 272 M170 296 L176 278 M186 296 L194 282" stroke="#9aa1ab" stroke-width="3" stroke-linecap="round"/><rect x="134" y="290" width="70" height="7" rx="2" fill="#5a9fd8"/>' },
  /* gloves: only change the hands */
  { id: "bluegloves", slot: "gloves", name: "Blue gloves", price: 30, hand: "#5b8fd8" },
  { id: "purplegloves", slot: "gloves", name: "Purple gloves", price: 40, hand: "#8a62d9" },
  { id: "rainbowgloves", slot: "gloves", name: "Rainbow gloves", price: 80, hand: "url(#stRainbowR)" },
  /* on the back */
  { id: "cape", slot: "back", name: "Superhero cape", price: 300, svg: '<g class="st-cape"><path d="M60 204 L140 204 L178 420 Q100 440 22 420 Z" fill="#e03a2f"/><path d="M60 204 L140 204 L160 300 Q100 320 40 300 Z" fill="#c42e25" opacity=".45"/></g>' },
  { id: "wings", slot: "back", name: "Angel wings", price: 350, svg: () => {
      const w = side => { const m = side < 0 ? "" : ' transform="translate(200 0) scale(-1 1)"';
        return '<g' + m + '><path d="M62 228 Q20 150 -18 160 Q-6 178 -2 186 Q-22 196 -8 210 Q-24 222 -6 236 Q-18 254 4 262 Q22 290 60 262 Z" fill="#ffffff" stroke="#d6dbe2" stroke-width="3" stroke-linejoin="round"/><path d="M50 236 Q20 220 4 230 M50 250 Q24 246 10 254 M54 222 Q22 196 8 204" stroke="#d6dbe2" stroke-width="3" fill="none"/></g>'; };
      return '<g class="st-wings">' + w(-1) + w(1) + '</g>';
    } },
];

/* ambulance and scene items */
ST_ITEMS.push(
  { id: "roadamb", slot: "vehicle", role: "para", name: "Road ambulance", price: 0 },
  { id: "heli", slot: "vehicle", role: "para", name: "Rescue helicopter", price: 1200 },
  { id: "plane", slot: "vehicle", role: "para", name: "Air ambulance plane", price: 1500 },
  { id: "classic", slot: "livery", role: "para", name: "Classic white", price: 0 },
  { id: "battenburg", slot: "livery", role: "para", name: "Battenburg", price: 200 },
  { id: "racing", slot: "livery", role: "para", name: "Racing stripes", price: 150 },
  { id: "pink", slot: "livery", role: "para", name: "Pink polka dot", price: 150 },
  { id: "flames", slot: "livery", role: "para", name: "Hot rod flames", price: 300 },
  { id: "rainbow", slot: "livery", role: "para", name: "Rainbow", price: 400 },
  { id: "galaxy", slot: "livery", role: "para", name: "Galaxy", price: 450 },
  { id: "gold", slot: "livery", role: "para", name: "Solid gold", price: 900 },
  { id: "stdlights", slot: "lights", role: "para", name: "Red and blue", price: 0 },
  { id: "rainbowlights", slot: "lights", role: "para", name: "Rainbow bar", price: 250 },
  { id: "goldlights", slot: "lights", role: "para", name: "Gold bar", price: 200 },
  { id: "stdwheels", slot: "wheels", role: "para", name: "Standard", price: 0 },
  { id: "chrome", slot: "wheels", role: "para", name: "Chrome rims", price: 120 },
  { id: "rainbowwheels", slot: "wheels", role: "para", name: "Rainbow rims", price: 200 },
  { id: "goldwheels", slot: "wheels", role: "para", name: "Gold rims", price: 250 },
  { id: "heart", slot: "decal", role: "para", name: "Rainbow heart", price: 80 },
  { id: "stars", slot: "decal", role: "para", name: "Sparkles", price: 60 },
  { id: "onboard", slot: "decal", role: "para", name: "Pathbaby on board", price: 60 },
  { id: "googly", slot: "decal", role: "para", name: "Googly eyes", price: 100 },
  { id: "rack", slot: "roof", role: "para", name: "Surfboard rack", price: 250 },
  { id: "antlers", slot: "roof", role: "para", name: "Antlers and red nose", price: 150 },
  { id: "balloons", slot: "roof", role: "para", name: "Balloons", price: 120 },
  { id: "duck", slot: "roof", role: "para", name: "Giant rubber duck", price: 300 },
  { id: "pinkglow", slot: "glow", role: "para", name: "Pink glow", price: 150 },
  { id: "greenglow", slot: "glow", role: "para", name: "Green glow", price: 150 },
  { id: "rainbowglow", slot: "glow", role: "para", name: "Rainbow glow", price: 300 },
  { id: "garage", slot: "bg", role: "para", name: "Station garage", price: 0 },
  { id: "beach", slot: "bg", role: "para", name: "Beach", price: 200 },
  { id: "city", slot: "bg", role: "para", name: "City at night", price: 250 },
  { id: "snow", slot: "bg", role: "para", name: "Snowy mountains", price: 200 },
  { id: "space", slot: "bg", role: "para", name: "Outer space", price: 500 },
  { id: "theatregreen", slot: "bg", role: "periop", name: "Theatre green", price: 0 },
  { id: "theatreblue", slot: "bg", role: "periop", name: "Theatre blue", price: 100 },
  { id: "pinkwalls", slot: "bg", role: "periop", name: "Pastel pink", price: 150 },
  { id: "sea", slot: "bg", role: "periop", name: "Under the sea", price: 300 },
  { id: "starry", slot: "bg", role: "periop", name: "Starry night", price: 400 },
  { id: "stdlight", slot: "tlight", role: "periop", name: "Standard light", price: 0 },
  { id: "rainbowlight", slot: "tlight", role: "periop", name: "Rainbow light", price: 200 },
  { id: "goldlight", slot: "tlight", role: "periop", name: "Gold light", price: 250 },
  { id: "disco", slot: "tlight", role: "periop", name: "Disco ball", price: 350 },
  { id: "stdtable", slot: "ttable", role: "periop", name: "Standard table", price: 0 },
  { id: "pinktable", slot: "ttable", role: "periop", name: "Pink padding", price: 150 },
  { id: "goldtable", slot: "ttable", role: "periop", name: "Gold table", price: 400 },
  { id: "stdmon", slot: "tmon", role: "periop", name: "Standard monitor", price: 0 },
  { id: "rainbowmon", slot: "tmon", role: "periop", name: "Rainbow trace", price: 120 },
  { id: "babymon", slot: "tmon", role: "periop", name: "Pathbaby screensaver", price: 150 },
  { id: "manikin", slot: "tpatient", role: "periop", name: "Training manikin", price: 80 },
  { id: "teddy", slot: "tpatient", role: "periop", name: "Teddy bear", price: 150 },
  { id: "chicken", slot: "tpatient", role: "periop", name: "Rubber chicken", price: 100 },
  { id: "fairylights", slot: "twall", role: "periop", name: "Fairy lights", price: 120 },
  { id: "bunting", slot: "twall", role: "periop", name: "Bunting", price: 100 },
  { id: "dog", slot: "buddy", name: "Station dog", price: 300 },
  { id: "kiwi", slot: "buddy", name: "Kiwi", price: 250 },
  { id: "cat", slot: "buddy", name: "Station cat", price: 300 }
);

/* ---------- taonga and flags ---------- */
function stStar(cx, cy, r, fill, n, inner, rot) {
  n = n || 5; inner = inner || 0.42;
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = (rot || -90) * Math.PI / 180 + i * Math.PI / n, rr = i % 2 ? r * inner : r;
    d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(2) + " " + (cy + rr * Math.sin(a)).toFixed(2);
  }
  return '<path d="' + d + 'Z" fill="' + fill + '"/>';
}
const PNM = "url(#stPounamu)";
const CORD = '<path d="M82 202 Q86 236 100 250 Q114 236 118 202" stroke="#3b2416" stroke-width="2.5" fill="none"/>';

ST_ITEMS.push(
  { id: "heimatau", slot: "taonga", name: "Pounamu hei matau", price: 200, svg: CORD + '<path d="M100 248 Q86 250 86 266 Q86 286 104 288 Q116 288 118 276 L112 274 Q110 282 103 281 Q94 280 95 266 Q96 256 104 255 Z" fill="' + PNM + '" stroke="#1d5a35" stroke-width="1.5"/><circle cx="100" cy="252" r="2.2" fill="#3b2416"/><path d="M90 262 Q90 272 96 278" stroke="#c9f0d6" stroke-width="1.5" fill="none" opacity=".7"/>' },
  { id: "toki", slot: "taonga", name: "Pounamu toki", price: 200, svg: CORD + '<path d="M94 248 H106 L110 290 Q100 296 90 290 Z" fill="' + PNM + '" stroke="#1d5a35" stroke-width="1.5"/><circle cx="100" cy="254" r="2.2" fill="#3b2416"/><path d="M96 262 L95 286" stroke="#c9f0d6" stroke-width="1.5" opacity=".7"/>' },
  { id: "koru", slot: "taonga", name: "Pounamu koru", price: 200, svg: CORD + '<path d="M100 250 C118 252 122 274 108 282 C96 289 86 278 92 268 C96 262 106 264 105 271 C104 275 99 274 100 271" fill="none" stroke="' + PNM + '" stroke-width="7" stroke-linecap="round"/><path d="M100 250 C118 252 122 274 108 282 C96 289 86 278 92 268" fill="none" stroke="#c9f0d6" stroke-width="1.4" opacity=".6"/>' },
  { id: "pikorua", slot: "taonga", name: "Pounamu pikorua", price: 200, svg: CORD + '<path d="M100 250 C116 256 116 270 100 272 C84 274 84 290 100 294 C116 290 116 274 100 272 C84 270 84 256 100 250 Z" fill="none" stroke="' + PNM + '" stroke-width="6" stroke-linejoin="round"/><path d="M96 256 C90 262 92 268 98 270" stroke="#c9f0d6" stroke-width="1.4" fill="none" opacity=".6"/>' }
);

/* flags, each drawn in a 60 x 36 box */
const UJ = '<g clip-path="url(#stUJClip)"><rect width="30" height="18" fill="#012169"/><path d="M0 0 L30 18 M30 0 L0 18" stroke="#fff" stroke-width="3.6"/><path d="M0 0 L30 18 M30 0 L0 18" stroke="#C8102E" stroke-width="1.2"/><path d="M15 0 V18 M0 9 H30" stroke="#fff" stroke-width="6"/><path d="M15 0 V18 M0 9 H30" stroke="#C8102E" stroke-width="3.6"/></g>';
function ensign(field, fly) { return '<rect width="60" height="36" fill="' + field + '"/>' + UJ + (fly || ""); }
function stripesH(cols) { const h = 36 / cols.length; return cols.map((c, i) => '<rect y="' + (i * h).toFixed(2) + '" width="60" height="' + (h + 0.2).toFixed(2) + '" fill="' + c + '"/>').join(""); }
function stripesV(cols) { const w = 60 / cols.length; return cols.map((c, i) => '<rect x="' + (i * w).toFixed(2) + '" width="' + (w + 0.2).toFixed(2) + '" height="36" fill="' + c + '"/>').join(""); }
function fernFrond() {
  // a silver fern: a curved stem with leaflets that shrink towards the tip
  let s = '<path d="M14 33 Q20 12 50 5" stroke="#fff" stroke-width="1.6" fill="none"/>';
  for (let i = 1; i < 15; i++) {
    const t = i / 15, x = (1 - t) * (1 - t) * 14 + 2 * (1 - t) * t * 20 + t * t * 50, y = (1 - t) * (1 - t) * 33 + 2 * (1 - t) * t * 12 + t * t * 5;
    const dx = 2 * (1 - t) * 6 + 2 * t * 30, dy = 2 * (1 - t) * -21 + 2 * t * -7, ang = Math.atan2(dy, dx) * 180 / Math.PI, len = 6.5 * (1 - t * 0.7);
    s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + len.toFixed(1) + '" ry="1.3" fill="#fff" transform="rotate(' + (ang - 55).toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ') translate(' + (len * 0.8).toFixed(1) + ' 0)"/>';
    s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + len.toFixed(1) + '" ry="1.3" fill="#fff" transform="rotate(' + (ang + 55).toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ') translate(' + (len * 0.8).toFixed(1) + ' 0)"/>';
  }
  return s;
}
const MAPLE = '<path transform="translate(30 19) scale(0.62)" d="M0 -18 L4 -10 L9 -12 L7 -3 L14 -8 L12 -3 L18 -2 L11 4 L13 7 L3 6 L2 15 L-2 15 L-3 6 L-13 7 L-11 4 L-18 -2 L-12 -3 L-14 -8 L-7 -3 L-9 -12 L-4 -10 Z" fill="#d80621"/>';
const ST_FLAGS = {
  rainbow: () => stripesH(RAINBOW6),
  nz: () => ensign("#012169", [[45, 8, 2.6], [38.5, 16, 2.6], [51.5, 14, 2.2], [45, 28, 3]].map(([x, y, r]) => stStar(x, y, r + 0.9, "#fff") + stStar(x, y, r, "#C8102E")).join("")),
  tinorangatiratanga: () => '<rect width="60" height="36" fill="#fff"/><path d="M59.88 20.96 L18.05 20.96 L18.05 20.83 L19.69 20.33 L21.21 19.32 L22.91 17.37 L23.73 15.61 L24.08 14.10 L24.08 11.83 L23.50 9.57 L22.56 7.93 L21.21 6.48 L20.39 5.85 L19.10 5.22 L17.70 4.85 L0.00 4.85 L0.00 0.13 L59.88 0.06 L59.88 20.96Z" fill="#000"/><path d="M59.88 35.81 L0.00 35.81 L0.00 11.45 L16.88 11.39 L17.58 11.52 L18.98 12.15 L19.98 13.09 L20.80 14.60 L21.04 16.62 L20.33 18.76 L18.98 20.20 L18.69 20.27 L19.63 18.50 L19.63 16.99 L19.39 16.24 L18.81 15.36 L18.16 14.79 L17.23 14.41 L15.00 14.54 L13.36 15.29 L12.13 16.36 L11.31 17.50 L10.84 18.50 L10.49 19.76 L10.49 22.28 L10.84 23.54 L11.89 25.30 L13.12 26.50 L14.18 27.13 L16.17 27.63 L59.88 27.63 L59.88 35.81Z" fill="#d40000"/>',
  unitedtribes: () => {
    let s = '<rect width="60" height="36" fill="#fff"/><path d="M30 0 V36 M0 18 H60" stroke="#C8102E" stroke-width="5.4"/><rect width="27.3" height="15.3" fill="#00247d"/><path d="M13.65 0 V15.3 M0 7.65 H27.3" stroke="#000" stroke-width="4.4"/><path d="M13.65 0 V15.3 M0 7.65 H27.3" stroke="#C8102E" stroke-width="2.6"/>';
    [[6, 3.4], [21.3, 3.4], [6, 11.6], [21.3, 11.6]].forEach(([x, y]) => { s += stStar(x, y, 2.6, "#fff", 8, 0.45); });
    return s;
  },
  kiwi: () => '<rect width="60" height="36" fill="#012169"/><g transform="translate(9 9) scale(.9)" fill="#fff"><ellipse cx="14" cy="14" rx="13" ry="9"/><circle cx="2" cy="9" r="5"/><path d="M-1 10 Q-12 16 -16 19" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M10 22 L9 28 M18 22 L19 28" stroke="#fff" stroke-width="2"/></g>' + [[45, 8, 2.4], [39, 16, 2.4], [51.5, 14, 2], [45, 27, 2.8]].map(([x, y, r]) => stStar(x, y, r + 0.8, "#fff") + stStar(x, y, r, "#C8102E")).join(""),
  silverfern: () => '<rect width="60" height="36" fill="#000"/>' + fernFrond(),
  palestine: () => stripesH(["#000", "#fff", "#149954"]) + '<path d="M0 0 L22 18 L0 36 Z" fill="#e4312b"/>',
  samoa: () => '<rect width="60" height="36" fill="#ce1126"/><rect width="30" height="18" fill="#002b7f"/>' + stStar(15, 3.8, 2.3, "#fff") + stStar(9.5, 8.6, 2.3, "#fff") + stStar(20.5, 7.6, 2.1, "#fff") + stStar(15, 14, 2.6, "#fff") + stStar(18.3, 10.6, 1.2, "#fff"),
  tonga: () => '<rect width="60" height="36" fill="#c10000"/><rect width="26" height="16" fill="#fff"/><path d="M13 3 V13 M8 8 H18" stroke="#c10000" stroke-width="3.6"/>',
  fiji: () => ensign("#68bfe5", '<path d="M38 8 H52 V20 Q52 28 45 31 Q38 28 38 20 Z" fill="#fff" stroke="#888" stroke-width=".6"/><path d="M45 12 V31 M38 17 H52" stroke="#ce1126" stroke-width="2"/><rect x="38" y="8" width="14" height="4" fill="#ce1126"/><path d="M41 11 h6 l1 -2" stroke="#ffd100" stroke-width="1.2" fill="none"/><circle cx="41.5" cy="14.5" r="1.1" fill="#ffd100"/><path d="M48 22 l2 4" stroke="#3a8a3a" stroke-width="1.3"/>'),
  cookislands: () => { let s = ""; for (let i = 0; i < 15; i++) { const a = i / 15 * 2 * Math.PI - Math.PI / 2; s += stStar(45 + 9 * Math.cos(a), 18 + 9 * Math.sin(a), 1.4, "#fff"); } return ensign("#012169", s); },
  niue: () => '<rect width="60" height="36" fill="#fed100"/>' + UJ + '<circle cx="15" cy="9" r="3" fill="#012169"/>' + stStar(15, 9, 2.1, "#fed100") + stStar(15, 3, 1.3, "#fed100") + stStar(15, 15, 1.3, "#fed100") + stStar(7, 9, 1.3, "#fed100") + stStar(23, 9, 1.3, "#fed100"),
  tokelau: () => '<rect width="60" height="36" fill="#00247d"/><path d="M8 26 Q30 33 52 26 Q50 30 46 31 H14 Q10 30 8 26 Z" fill="#fed100"/><path d="M10 25 Q30 30 50 25 L49 26 Q30 31 11 26 Z" fill="#fed100"/>' + stStar(9, 6, 1.8, "#fff") + stStar(5, 11, 1.8, "#fff") + stStar(13, 11, 1.6, "#fff") + stStar(9, 17, 2, "#fff"),
  tuvalu: () => ensign("#5b97b1", [[44, 6], [54, 8], [38, 14], [50, 14], [56, 20], [42, 22], [48, 26], [36, 30], [54, 30]].map(([x, y]) => stStar(x, y, 1.9, "#ffce00")).join("")),
  kiribati: () => '<rect width="60" height="22" fill="#ce1126"/><path d="M18 22 A12 12 0 0 1 42 22 Z" fill="#fcd116"/><g stroke="#fcd116" stroke-width="1.4">' + [-80, -60, -40, -20, 0, 20, 40, 60, 80].map(a => { const r = a * Math.PI / 180; return '<path d="M' + (30 + 13 * Math.sin(r)).toFixed(1) + ' ' + (22 - 13 * Math.cos(r)).toFixed(1) + ' L' + (30 + 17 * Math.sin(r)).toFixed(1) + ' ' + (22 - 17 * Math.cos(r)).toFixed(1) + '"/>'; }).join("") + '</g><path d="M18 6 Q24 2 30 6 Q36 2 42 6 Q36 5 30 9 Q24 5 18 6 Z" fill="#fcd116"/>' + [22, 26.5, 31].map((y, i) => '<rect y="' + y + '" width="60" height="' + (i < 2 ? 4.5 : 5) + '" fill="#003f87"/><path d="M0 ' + (y + 4.5) + ' Q7.5 ' + (y + 3) + ' 15 ' + (y + 4.5) + ' T30 ' + (y + 4.5) + ' T45 ' + (y + 4.5) + ' T60 ' + (y + 4.5) + '" stroke="#fff" stroke-width="1.6" fill="none"/>').join(""),
  png: () => '<path d="M0 0 H60 V36 Z" fill="#ce1126"/><path d="M0 0 V36 H60 Z" fill="#000"/><path d="M38 12 Q44 6 52 8 Q48 10 50 13 Q46 12 44 16 Q42 13 38 12 Z M44 16 Q48 22 54 22" fill="#fcd116" stroke="#fcd116" stroke-width="1"/>' + stStar(12, 15, 1.9, "#fff") + stStar(7, 21, 1.9, "#fff") + stStar(17, 21, 1.7, "#fff") + stStar(12, 29, 2.1, "#fff") + stStar(14.5, 24, 1, "#fff"),
  australia: () => ensign("#012169", stStar(15, 27, 4.4, "#fff", 7, 0.45) + stStar(45, 30, 2.6, "#fff", 7, 0.45) + stStar(38, 17, 2.6, "#fff", 7, 0.45) + stStar(45, 6, 2.6, "#fff", 7, 0.45) + stStar(52, 14, 2.6, "#fff", 7, 0.45) + stStar(48.5, 20, 1.4, "#fff")),
  canada: () => stripesV(["#d80621", "#fff", "#fff", "#d80621"]) + MAPLE,
  norway: () => '<rect width="60" height="36" fill="#ba0c2f"/><path d="M21.8 0 V36 M0 18 H60" stroke="#fff" stroke-width="10.9"/><path d="M21.8 0 V36 M0 18 H60" stroke="#00205b" stroke-width="5.4"/>',
  uk: () => '<g transform="scale(2)">' + UJ + '</g>',
  ireland: () => stripesV(["#169b62", "#fff", "#ff883e"]),
  scotland: () => '<rect width="60" height="36" fill="#005eb8"/><path d="M0 0 L60 36 M60 0 L0 36" stroke="#fff" stroke-width="7"/>',
  usa: () => { let s = stripesH(["#b22234", "#fff", "#b22234", "#fff", "#b22234", "#fff", "#b22234", "#fff", "#b22234", "#fff", "#b22234", "#fff", "#b22234"]) + '<rect width="24" height="19.4" fill="#3c3b6e"/>'; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) s += '<circle cx="' + (2.2 + c * 3.9 + (r % 2) * 1.9) + '" cy="' + (2.2 + r * 3.8) + '" r=".9" fill="#fff"/>'; return s; },
  india: () => stripesH(["#ff9933", "#fff", "#138808"]) + '<circle cx="30" cy="18" r="4.6" fill="none" stroke="#000080" stroke-width="1"/><circle cx="30" cy="18" r="1" fill="#000080"/><path d="M30 13.4 V22.6 M25.4 18 H34.6 M26.7 14.7 L33.3 21.3 M33.3 14.7 L26.7 21.3" stroke="#000080" stroke-width=".5"/>',
  china: () => '<rect width="60" height="36" fill="#ee1c25"/>' + stStar(10, 9, 5.4, "#ffff00") + stStar(20, 3.6, 1.8, "#ffff00", 5, 0.42, -60) + stStar(24, 7.2, 1.8, "#ffff00", 5, 0.42, -75) + stStar(24, 12.6, 1.8, "#ffff00", 5, 0.42, -100) + stStar(20, 16.2, 1.8, "#ffff00", 5, 0.42, -120),
  philippines: () => '<rect width="60" height="18" fill="#0038a8"/><rect y="18" width="60" height="18" fill="#ce1126"/><path d="M0 0 L31 18 L0 36 Z" fill="#fff"/><circle cx="10.5" cy="18" r="3.4" fill="#fcd116"/><g stroke="#fcd116" stroke-width="1.1">' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return '<path d="M' + (10.5 + 4.2 * Math.cos(r)).toFixed(1) + ' ' + (18 + 4.2 * Math.sin(r)).toFixed(1) + ' L' + (10.5 + 6.6 * Math.cos(r)).toFixed(1) + ' ' + (18 + 6.6 * Math.sin(r)).toFixed(1) + '"/>'; }).join("") + '</g>' + stStar(3.2, 4, 1.6, "#fcd116") + stStar(3.2, 32, 1.6, "#fcd116") + stStar(25.5, 18, 1.6, "#fcd116"),
  southafrica: () => '<rect width="60" height="18" fill="#e03c31"/><rect y="18" width="60" height="18" fill="#001489"/><path d="M0 0 L22 18 L0 36 M22 18 H60" stroke="#fff" stroke-width="12" fill="none"/><path d="M0 0 L22 18 L0 36 M22 18 H60" stroke="#007749" stroke-width="7.2" fill="none"/><path d="M0 5.4 L15.6 18 L0 30.6 Z" fill="#ffb81c"/><path d="M0 8.6 L11.6 18 L0 27.4 Z" fill="#000"/>',
  japan: () => '<rect width="60" height="36" fill="#fff"/><circle cx="30" cy="18" r="10.8" fill="#bc002d"/>',
  taiwan: () => '<rect width="60" height="36" fill="#fe0000"/><rect width="30" height="18" fill="#000095"/>' + stStar(15, 9, 6.4, "#fff", 12, 0.6) + '<circle cx="15" cy="9" r="3.6" fill="#000095"/><circle cx="15" cy="9" r="3" fill="#fff"/>'
};
const ST_FLAG_LIST = [
  ["rainbow", "Rainbow flag"], ["tinorangatiratanga", "Tino Rangatiratanga"], ["unitedtribes", "United Tribes of NZ"], ["nz", "New Zealand"], ["silverfern", "Silver fern"], ["kiwi", "Kiwi flag"],
  ["samoa", "Samoa"], ["tonga", "Tonga"], ["fiji", "Fiji"], ["cookislands", "Cook Islands"], ["niue", "Niue"], ["tokelau", "Tokelau"], ["tuvalu", "Tuvalu"], ["kiribati", "Kiribati"], ["png", "Papua New Guinea"],
  ["palestine", "Palestine"], ["australia", "Australia"], ["canada", "Canada"], ["norway", "Norway"], ["uk", "United Kingdom"], ["ireland", "Ireland"], ["scotland", "Scotland"],
  ["usa", "United States"], ["india", "India"], ["china", "China"], ["taiwan", "Taiwan"], ["philippines", "Philippines"], ["southafrica", "South Africa"], ["japan", "Japan"]
];
ST_FLAG_LIST.forEach(([k, name]) => ST_ITEMS.push({ id: "flag_" + k, slot: "flag", name: name, price: 60, flag: k }));
function stFlagArt(id) {
  const it = ST_BY_ID[id];
  if (!it || !it.flag) return "";
  return '<g clip-path="url(#stFlagClip)"><rect width="60" height="36" fill="#fff"/>' + ST_FLAGS[it.flag]() + '</g><rect width="60" height="36" fill="none" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>';
}
// on a pole at the back of the ambulance, waving
function stFlagOnAmb(eq) {
  if (!eq.flag) return "";
  return '<path d="M178 90 V22" stroke="#7a7f88" stroke-width="2.4"/><circle cx="178" cy="21" r="2.4" fill="#d9a514"/><g transform="translate(179 23) scale(.7)"><g class="st-flag">' + stFlagArt(eq.flag) + '</g></g>';
}
// hung on the theatre wall
function stFlagOnWall(eq, outdoor) {
  if (!eq.flag) return "";
  if (outdoor) return '<g transform="translate(200 26) scale(.58)"><path d="M4 -10 V0 M56 -10 V0" stroke="#7a7f88" stroke-width="2"/>' + stFlagArt(eq.flag) + '</g>';
  return '<g transform="translate(150 96) scale(.58)"><path d="M-2 -6 H62" stroke="#7a7f88" stroke-width="3"/><path d="M4 -6 L0 0 M56 -6 L60 0" stroke="#7a7f88" stroke-width="1.5"/>' + stFlagArt(eq.flag) + '</g>';
}

/* musical instruments, held across the body (hands are drawn over them) */
function guitarShape(body, dark, scale, hole) {
  return '<g transform="scale(' + scale + ')">' +
    '<rect x="-4.5" y="-112" width="9" height="86" fill="#5a3a20"/><path d="M-4.5 -100 H4.5 M-4.5 -88 H4.5 M-4.5 -76 H4.5 M-4.5 -64 H4.5 M-4.5 -52 H4.5 M-4.5 -40 H4.5" stroke="#c9b48a" stroke-width="1.2"/>' +
    '<path d="M-7 -132 H7 L6 -110 H-6 Z" fill="#3b2416"/><circle cx="-8" cy="-126" r="2" fill="#c7ccd2"/><circle cx="8" cy="-126" r="2" fill="#c7ccd2"/><circle cx="-8" cy="-116" r="2" fill="#c7ccd2"/><circle cx="8" cy="-116" r="2" fill="#c7ccd2"/>' +
    '<path d="M0 -44 C-22 -44 -24 -28 -16 -20 C-30 -12 -32 18 0 26 C32 18 30 -12 16 -20 C24 -28 22 -44 0 -44 Z" fill="' + body + '" stroke="' + dark + '" stroke-width="2.5"/>' +
    (hole ? '<circle cx="0" cy="-14" r="7.5" fill="#2a1a0e"/>' : "") + '<rect x="-9" y="8" width="18" height="4" rx="1.5" fill="#3b2416"/>' +
    '<path d="M-2.5 -110 V10 M0 -110 V10 M2.5 -110 V10" stroke="#eee" stroke-width=".6" opacity=".8"/></g>';
}
ST_ITEMS.push(
  { id: "ukulele", slot: "music", name: "Ukulele", price: 100, svg: '<g transform="translate(116 286) rotate(-52)">' + guitarShape("#e7b46a", "#a8743a", 0.62, true) + '</g>' },
  { id: "guitar", slot: "music", name: "Acoustic guitar", price: 200, svg: '<g transform="translate(116 290) rotate(-56)">' + guitarShape("#d99a4e", "#8a552c", 0.95, true) + '</g>' },
  { id: "electric", slot: "music", name: "Electric guitar", price: 300, svg: '<g transform="translate(116 290) rotate(-56)">' + guitarShape("#e03a2f", "#8f1d16", 0.95, false) + '<g transform="scale(.95)"><path d="M-10 -30 Q-2 -34 8 -26 L10 0 Q0 6 -12 0 Z" fill="#f4f4f0"/><rect x="-7" y="-20" width="14" height="3" fill="#333"/><rect x="-7" y="-10" width="14" height="3" fill="#333"/><circle cx="12" cy="12" r="2" fill="#f4f4f0"/></g></g><path d="M60 214 Q40 260 70 322" stroke="#222" stroke-width="3" fill="none"/>' },
  { id: "keytar", slot: "music", name: "Keytar", price: 300, svg: () => {
      let k = '<g transform="translate(100 286) rotate(-22)"><path d="M-74 -10 H52 Q70 -10 72 4 Q70 18 52 18 H-74 Q-80 18 -80 12 V-4 Q-80 -10 -74 -10 Z" fill="#2b2b33"/><rect x="-66" y="-4" width="108" height="18" fill="#fff"/>';
      for (let i = 0; i < 18; i++) k += '<path d="M' + (-66 + i * 6) + ' -4 V14" stroke="#9aa0aa" stroke-width=".8"/>';
      [1, 2, 4, 5, 6, 8, 9, 11, 12, 13, 15, 16].forEach(i => { k += '<rect x="' + (-67.6 + i * 6) + '" y="-4" width="3.4" height="10" fill="#111"/>'; });
      return k + '<rect x="46" y="-14" width="32" height="8" rx="3" fill="#ff5fa2"/><circle cx="58" cy="6" r="3" fill="#38c6f4"/><circle cx="66" cy="6" r="3" fill="#ffd23f"/></g>';
    } },
  { id: "sax", slot: "music", name: "Saxophone", price: 250, svg: '<path d="M96 214 Q88 216 90 226" stroke="#222" stroke-width="3" fill="none"/><path d="M92 226 L96 300 Q98 316 112 314 Q124 312 126 298 L128 284" stroke="url(#stGold)" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M118 286 Q128 270 144 276 L136 296 Z" fill="url(#stGold)" stroke="#a87a0a" stroke-width="2"/><g fill="#fff3b0" stroke="#a87a0a" stroke-width="1"><circle cx="94" cy="246" r="3"/><circle cx="95" cy="260" r="3"/><circle cx="96" cy="274" r="3"/><circle cx="97" cy="288" r="3"/></g>' },
  { id: "clarinet", slot: "music", name: "Clarinet", price: 200, svg: '<g transform="rotate(-24 100 232)" stroke="#9aa1ab" stroke-width="1.6"><rect x="96" y="214" width="8" height="10" rx="2" fill="#2b2b33"/><rect x="95" y="222" width="10" height="84" rx="3" fill="#1b1b20"/><path d="M95 302 L88 326 Q100 332 112 326 L105 302 Z" fill="#1b1b20"/></g><g transform="rotate(-24 100 232)"><path d="M99 226 V300" stroke="#5a5a66" stroke-width="1.5"/><path d="M95 240 H105 M95 264 H105 M95 286 H105" stroke="#dfe3e8" stroke-width="2.5"/><ellipse cx="100" cy="326" rx="12" ry="3" fill="#dfe3e8"/><g fill="#dfe3e8"><circle cx="100" cy="248" r="2.4"/><circle cx="100" cy="256" r="2.4"/><circle cx="100" cy="272" r="2.4"/><circle cx="100" cy="280" r="2.4"/><circle cx="100" cy="294" r="2.4"/></g></g>' },
  { id: "trumpet", slot: "music", name: "Trumpet", price: 200, svg: '<g transform="translate(150 300)"><rect x="0" y="-4" width="44" height="6" rx="3" fill="url(#stGold)"/><rect x="6" y="4" width="30" height="6" rx="3" fill="url(#stGold)"/><path d="M6 2 Q0 7 6 10 M36 2 Q42 7 36 10" stroke="#d9a514" stroke-width="3" fill="none"/><rect x="14" y="-12" width="4" height="10" fill="#b8860b"/><rect x="21" y="-12" width="4" height="10" fill="#b8860b"/><rect x="28" y="-12" width="4" height="10" fill="#b8860b"/><path d="M44 -4 L64 -14 V12 L44 2 Z" fill="url(#stGold)" stroke="#a87a0a" stroke-width="1.5"/><ellipse cx="64" cy="-1" rx="3" ry="13" fill="#f6c90e" stroke="#a87a0a" stroke-width="1.5"/><rect x="-8" y="-3" width="8" height="4" rx="1" fill="#c7ccd2"/></g>' },
  { id: "violin", slot: "music", name: "Violin", price: 250, svg: '<g transform="translate(70 238) rotate(62)"><path d="M0 -26 C-12 -26 -13 -16 -9 -11 C-16 -6 -17 12 0 16 C17 12 16 -6 9 -11 C13 -16 12 -26 0 -26 Z" fill="#a24a16" stroke="#5e2608" stroke-width="2"/><path d="M-4 -10 q-2 4 0 8 M4 -10 q2 4 0 8" stroke="#2a1205" stroke-width="1.5" fill="none"/><rect x="-2.5" y="-62" width="5" height="38" fill="#1e1e1e"/><circle cx="0" cy="-64" r="4" fill="#5e2608"/></g><path d="M166 304 L54 206" stroke="#7a4b23" stroke-width="2.5"/><path d="M164 300 L58 208" stroke="#f4f0e0" stroke-width="1"/>' },
  { id: "snare", slot: "music", name: "Snare drum", price: 200, svg: '<path d="M70 210 L92 296 M130 210 L108 296" stroke="#2b2b33" stroke-width="3"/><rect x="62" y="296" width="76" height="30" fill="#e03a2f"/><path d="M66 296 V326 M80 296 V326 M94 296 V326 M108 296 V326 M122 296 V326 M134 296 V326" stroke="#d9dde3" stroke-width="2"/><ellipse cx="100" cy="326" rx="38" ry="8" fill="#b02a22"/><ellipse cx="100" cy="296" rx="38" ry="8" fill="#f4f4f0" stroke="#b9bfc6" stroke-width="2.5"/><path d="M38 300 L84 282 M162 300 L116 282" stroke="#e8c98f" stroke-width="5" stroke-linecap="round"/>' },
  { id: "tambourine", slot: "music", name: "Tambourine", price: 100, svg: '<circle cx="182" cy="290" r="20" fill="#f4ecd8" stroke="#b07a45" stroke-width="5"/><g fill="#c7ccd2" stroke="#8a9099" stroke-width="1">' + [0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return '<ellipse cx="' + (182 + 20 * Math.cos(r)).toFixed(1) + '" cy="' + (290 + 20 * Math.sin(r)).toFixed(1) + '" rx="4.5" ry="2.5"/>'; }).join("") + '</g><path d="M180 270 l2 -6 2 6" stroke="#ff5fa2" stroke-width="2" fill="none"/>' }
);

/* hair: a cap over the top of the head, plus anything that hangs (drawn over the shoulders) or sits behind */
const HAIR_CAP = "M25 82 Q18 -18 100 -20 Q182 -18 175 82 Q170 54 152 44 Q100 26 48 44 Q30 54 25 82 Z";
function hairCap(col, extra) { return '<path d="' + HAIR_CAP + '" fill="' + col + '"/>' + (extra || ""); }
function hairStrands(col) { return '<path d="M48 30 Q60 6 82 0 M70 30 Q84 4 104 -2 M98 28 Q116 2 136 4 M126 32 Q142 14 156 22" stroke="' + col + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>'; }
function locs(col, hi) {
  let s = "";
  const one = (x0, y0, x1, y1) => '<path d="M' + x0 + ' ' + y0 + ' Q' + ((x0 + x1) / 2 + (x0 < 100 ? -6 : 6)) + ' ' + ((y0 + y1) / 2) + ' ' + x1 + ' ' + y1 + '" stroke="' + col + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M' + x0 + ' ' + (y0 + 14) + ' Q' + ((x0 + x1) / 2 + (x0 < 100 ? -6 : 6)) + ' ' + ((y0 + y1) / 2) + ' ' + x1 + ' ' + (y1 - 8) + '" stroke="' + hi + '" stroke-width="2" fill="none" stroke-dasharray="3 7" stroke-linecap="round"/>';
  [[30, 50, 18, 236], [40, 44, 34, 250], [24, 70, 8, 222], [52, 40, 52, 196]].forEach(([a, b, c, d]) => { s += one(a, b, c, d) + one(200 - a, b, 200 - c, d); });
  return s;
}
ST_ITEMS.push(
  { id: "crop", slot: "hair", name: "Short crop", price: 40, svg: hairCap("#5a3a22", hairStrands("#7a5434")) },
  { id: "curly", slot: "hair", name: "Ginger curls", price: 100, svg: () => {
      let c = hairCap("#c2541f");
      [[40, 50], [56, 30], [76, 16], [100, 10], [124, 16], [144, 30], [160, 50], [32, 70], [168, 70], [66, 0], [100, -8], [134, 0], [86, -2], [116, -2]].forEach(([x, y]) => { c += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#d8692c"/><path d="M' + (x - 5) + ' ' + y + ' a5 5 0 1 1 5 5" stroke="#a8431a" stroke-width="2" fill="none"/>'; });
      return c;
    } },
  { id: "spiky", slot: "hair", name: "Frosted spikes", price: 100, svg: () => {
      let c = hairCap("#4a3324");
      for (let i = 0; i < 9; i++) { const x = 34 + i * 16.5, y = 30 - Math.sin(i / 8 * Math.PI) * 26; c += '<path d="M' + (x - 11) + ' ' + (y + 22) + ' L' + (x + 2) + ' ' + (y - 26) + ' L' + (x + 12) + ' ' + (y + 22) + ' Z" fill="#4a3324"/><path d="M' + (x - 3) + ' ' + (y - 6) + ' L' + (x + 2) + ' ' + (y - 26) + ' L' + (x + 6) + ' ' + (y - 6) + ' Z" fill="#ffe27a"/>'; }
      return c;
    } },
  { id: "mohawk", slot: "hair", name: "Mohawk", price: 120, svg: () => {
      let c = '<path d="M86 22 Q84 0 82 -20 L116 -20 Q116 0 114 22 Q100 14 86 22 Z" fill="#1d1d22"/>';
      for (let i = 0; i < 6; i++) c += '<path d="M' + (82 + i * 5.6) + ' -14 L' + (85 + i * 5.6) + ' ' + (-64 + Math.abs(i - 2.5) * 6) + ' L' + (91 + i * 5.6) + ' -14 Z" fill="#1d1d22"/>';
      return c + '<path d="M90 16 V-40 M100 14 V-48 M110 16 V-40" stroke="#3a3a44" stroke-width="2" opacity=".7"/>';
    } },
  { id: "rainbowmohawk", slot: "hair", name: "Rainbow mohawk", price: 200, svg: () => {
      let c = "";
      RAINBOW6.forEach((col, i) => { const x = 82 + i * 6; c += '<path d="M' + x + ' ' + (18 + Math.abs(i - 2.5) * 1.5) + ' L' + x + ' -14 L' + (x + 3) + ' ' + (-66 + Math.abs(i - 2.5) * 7) + ' L' + (x + 6) + ' -14 L' + (x + 6) + ' ' + (18 + Math.abs(i - 2.5) * 1.5) + ' Z" fill="' + col + '"/>'; });
      return c;
    } },
  { id: "dreads", slot: "hair", name: "Dreadlocks", price: 150, svg: () => hairCap("#2a1d14", '<path d="M40 40 Q60 10 80 30 M70 20 Q92 -4 112 20 M104 24 Q130 -2 150 34 M56 6 Q76 -12 96 4 M110 2 Q132 -10 146 10" stroke="#4a3526" stroke-width="7" fill="none" stroke-linecap="round"/>') + locs("#2a1d14", "#5a4432") },
  { id: "afro", slot: "hair", name: "Afro", price: 150, under: '<circle cx="100" cy="46" r="100" fill="#1f1611"/><circle cx="100" cy="46" r="100" fill="url(#stCurls)"/>', svg: hairCap("#1f1611", '<path d="M30 70 Q24 20 52 6 M170 70 Q176 20 148 6" stroke="#1f1611" stroke-width="16" fill="none" stroke-linecap="round"/>') },
  { id: "bun", slot: "hair", name: "Man bun", price: 100, svg: hairCap("#3d2a1c", hairStrands("#5e4330") + '<circle cx="100" cy="-24" r="22" fill="#3d2a1c"/><path d="M84 -26 Q100 -40 116 -26 M86 -18 Q100 -30 114 -18" stroke="#5e4330" stroke-width="3" fill="none"/><rect x="88" y="-6" width="24" height="6" rx="3" fill="#2b2b33"/>') },
  { id: "mullet", slot: "hair", name: "Mullet", price: 120, svg: hairCap("#8a5a2b", hairStrands("#b07a45") + '<path d="M24 76 Q14 140 30 196 Q40 210 52 202 Q40 150 40 96 Z M176 76 Q186 140 170 196 Q160 210 148 202 Q160 150 160 96 Z" fill="#8a5a2b"/><path d="M30 120 Q28 160 38 190 M170 120 Q172 160 162 190" stroke="#b07a45" stroke-width="3" fill="none"/>') },
  { id: "longhair", slot: "hair", name: "Long hair", price: 120, svg: hairCap("#e2b85c", hairStrands("#f4d590") + '<path d="M24 74 Q8 180 18 262 Q32 270 50 262 Q42 170 44 70 Z M176 74 Q192 180 182 262 Q168 270 150 262 Q158 170 156 70 Z" fill="#e2b85c"/><path d="M28 120 Q22 190 30 250 M172 120 Q178 190 170 250" stroke="#f4d590" stroke-width="3" fill="none"/>') },
  { id: "pinkbob", slot: "hair", name: "Pink bob", price: 120, svg: hairCap("#ff6fb1", '<path d="M24 74 Q14 130 26 160 Q44 168 50 156 Q42 110 46 60 Z M176 74 Q186 130 174 160 Q156 168 150 156 Q158 110 154 60 Z" fill="#ff6fb1"/><path d="M44 50 Q100 30 156 50" stroke="#ff9bcb" stroke-width="5" fill="none" stroke-linecap="round"/>') },
  { id: "braids", slot: "hair", name: "Braids", price: 150, svg: () => {
      let b = hairCap("#2e1f16", '<path d="M100 -18 V40" stroke="#4a3526" stroke-width="3"/>');
      [[30, 1], [170, -1]].forEach(([x, d]) => { for (let i = 0; i < 9; i++) b += '<ellipse cx="' + (x + d * 2 * (i % 2)) + '" cy="' + (90 + i * 20) + '" rx="10" ry="12" fill="#2e1f16" stroke="#4a3526" stroke-width="2"/>'; b += '<rect x="' + (x - 6) + '" y="266" width="12" height="7" rx="3" fill="#ff5fa2"/>'; });
      return b;
    } },
  { id: "ponytail", slot: "hair", name: "Ponytail", price: 100, under: '<path d="M150 20 Q214 30 206 120 Q200 170 184 196 Q194 130 172 60 Z" fill="#6b4226"/>', svg: hairCap("#6b4226", hairStrands("#8f6040") + '<rect x="152" y="18" width="14" height="16" rx="5" transform="rotate(30 159 26)" fill="#38c6f4"/>') }
);

/* native birds: tree birds perch on a branch between the person and the vehicle, sea birds fly above,
   ground birds stand in front of the vehicle */
const TWIG = '<path d="M106 86 Q140 79 174 84" stroke="#6b4a2f" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M162 83 q8 -9 15 -4 q-6 7 -15 4 Z" fill="#3f8a4a"/><path d="M114 85 q-6 -8 -12 -5 q4 7 12 5 Z" fill="#4e9a57"/>';
const PERCH_BOX = "100 16 104 104", FLY_BOX = "92 -10 104 104", GROUND_BOX = "272 132 94 94";
function fanTail(cx, cy, r) {
  let s = "";
  for (let i = 0; i < 7; i++) {
    const a = (138 + i * 14) * Math.PI / 180, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
    s += '<path d="M' + cx + ' ' + cy + ' L' + x.toFixed(1) + ' ' + y.toFixed(1) + '" stroke="' + (i % 2 ? "#2f2925" : "#3d3530") + '" stroke-width="5" stroke-linecap="round"/><path d="M' + (cx + (r - 3) * Math.cos(a)).toFixed(1) + ' ' + (cy + (r - 3) * Math.sin(a)).toFixed(1) + ' L' + x.toFixed(1) + ' ' + y.toFixed(1) + '" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>';
  }
  return s;
}
const feet = (x, y) => '<path d="M' + (x - 3) + ' ' + y + ' v4 M' + (x + 3) + ' ' + y + ' v4" stroke="#3a2a1a" stroke-width="1.6" stroke-linecap="round"/>';
const BIRDS = [
  ["piwakawaka", "Pīwakawaka", 100, PERCH_BOX, TWIG + fanTail(134, 76, 17) + '<ellipse cx="141" cy="75" rx="8.5" ry="6" fill="#7a6a5a"/><ellipse cx="143" cy="78" rx="5.5" ry="3.6" fill="#e7c48f"/><circle cx="148" cy="69" r="4.6" fill="#4b4038"/><path d="M145 66.5 q3 -1.5 6 0" stroke="#fff" stroke-width="1.4" fill="none"/><circle cx="149" cy="68.6" r="1.2" fill="#111"/><path d="M152.4 69.4 l3 .6 -3 1 z" fill="#222"/>' + feet(141, 80)],
  ["tui", "Tūī", 120, PERCH_BOX, TWIG + '<path d="M131 76 L118 84 L122 86 L134 80 Z" fill="#1d2a2e"/><ellipse cx="140" cy="72" rx="10" ry="8" fill="#1f2d33"/><ellipse cx="137" cy="70" rx="6" ry="4" fill="#2f5f5c" opacity=".7"/><circle cx="150" cy="63" r="6" fill="#1f2d33"/><circle cx="152" cy="62" r="1.3" fill="#111"/><path d="M155.5 62 q5 1 6 5" stroke="#111" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="151.5" cy="71" r="2.8" fill="#fff"/><circle cx="154" cy="69.4" r="2.2" fill="#fff"/><path d="M144 66 l2 3 M146 65 l2 3" stroke="#d9e3e8" stroke-width=".8"/>' + feet(140, 79)],
  ["kereru", "Kererū", 120, PERCH_BOX, TWIG + '<path d="M130 74 L116 80 L120 84 L132 79 Z" fill="#2e6b4f"/><ellipse cx="140" cy="72" rx="12" ry="9.5" fill="#fff"/><path d="M128 70 Q132 60 146 61 Q154 64 152 72 Q140 66 128 70 Z" fill="#2e6b4f"/><ellipse cx="136" cy="68" rx="9" ry="5" fill="#3d7a5c"/><circle cx="151" cy="62" r="6.5" fill="#36755a"/><circle cx="153" cy="61" r="1.8" fill="#d2232a"/><circle cx="153" cy="61" r=".8" fill="#111"/><path d="M157 61.5 l4.5 1.5 -4.5 1.2 z" fill="#d2232a"/>' + feet(141, 81)],
  ["ruru", "Ruru", 150, PERCH_BOX, TWIG + '<ellipse cx="140" cy="70" rx="10" ry="13" fill="#6b4a2f"/><ellipse cx="140" cy="64" rx="9" ry="7.5" fill="#8a6440"/><g fill="#e8d2a6"><circle cx="135" cy="76" r="1.4"/><circle cx="141" cy="79" r="1.4"/><circle cx="145" cy="74" r="1.4"/><circle cx="138" cy="72" r="1.2"/></g><circle cx="136" cy="63" r="3.8" fill="#f6c91c"/><circle cx="144" cy="63" r="3.8" fill="#f6c91c"/><circle cx="136" cy="63" r="2" fill="#111"/><circle cx="144" cy="63" r="2" fill="#111"/><path d="M140 66 l-1.5 2.5 h3 z" fill="#3a2a1a"/>' + feet(140, 82)],
  ["kea", "Kea", 160, PERCH_BOX, TWIG + '<path d="M130 76 L117 84 L121 86 L133 80 Z" fill="#55692f"/><ellipse cx="140" cy="72" rx="11" ry="8" fill="#6a7d3a"/><path d="M132 72 Q138 82 148 76 Q140 76 132 72 Z" fill="#e8792b"/><path d="M130 68 Q140 62 148 68" stroke="#4f5f2a" stroke-width="2" fill="none"/><circle cx="150" cy="64" r="6.5" fill="#7a8d44"/><circle cx="151.5" cy="62.5" r="1.3" fill="#111"/><path d="M155 62 q6 0 5 6 q-2 -3 -5 -2 z" fill="#5c5c62"/>' + feet(140, 80)],
  ["kakapo", "Kākāpō", 240, GROUND_BOX, '<ellipse cx="318" cy="221" rx="16" ry="3" fill="rgba(0,0,0,.18)"/><ellipse cx="318" cy="202" rx="19" ry="17" fill="#6b8f3a"/><path d="M304 196 q4 -3 8 0 M310 206 q4 -3 8 0 M302 208 q4 -3 8 0 M316 214 q4 -3 8 0" stroke="#3f5a22" stroke-width="1.6" fill="none"/><circle cx="330" cy="193" r="10" fill="#c9c46a"/><circle cx="327" cy="190" r="1.6" fill="#111"/><circle cx="334" cy="190" r="1.6" fill="#111"/><path d="M330 194 q4 1 3 6 q-3 -2 -5 -1 z" fill="#8a8a8e"/><path d="M312 218 v4 M324 218 v4" stroke="#7a6a5a" stroke-width="3" stroke-linecap="round"/>'],
  ["takahe", "Takahē", 200, GROUND_BOX, '<ellipse cx="318" cy="221" rx="15" ry="3" fill="rgba(0,0,0,.18)"/><path d="M312 208 L310 222 M322 208 L325 222" stroke="#d2232a" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="316" cy="199" rx="18" ry="13" fill="#3b55a6"/><path d="M300 196 Q312 186 328 192 Q316 194 300 196 Z" fill="#3f7a5a"/><ellipse cx="310" cy="194" rx="11" ry="5" fill="#4a8a66"/><circle cx="333" cy="186" r="7.5" fill="#33479a"/><circle cx="334" cy="184.5" r="1.4" fill="#111"/><path d="M336 179 Q346 181 346 190 Q342 192 337 190 Z" fill="#e0262f"/><path d="M299 199 l-5 -3 l1 6 z" fill="#fff"/>'],
  ["pukeko", "Pūkeko", 120, GROUND_BOX, '<ellipse cx="318" cy="221" rx="13" ry="3" fill="rgba(0,0,0,.18)"/><path d="M314 204 L311 221 M322 204 L326 221 M307 221 h8 M322 221 h9" stroke="#e0262f" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="317" cy="196" rx="13" ry="11" fill="#233a8a"/><path d="M305 192 Q316 183 328 190 Q316 192 305 192 Z" fill="#1b1b2a"/><path d="M304 198 l-6 -4 l2 7 z" fill="#fff"/><path d="M326 190 Q330 180 332 176" stroke="#233a8a" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="333" cy="174" r="5.5" fill="#233a8a"/><circle cx="334" cy="172.5" r="1.2" fill="#111"/><path d="M335 168 Q343 170 343 177 Q339 178 336 176 Z" fill="#e0262f"/>'],
  ["moa", "Moa", 400, "284 40 182 182", '<ellipse cx="360" cy="221" rx="26" ry="4" fill="rgba(0,0,0,.18)"/><path d="M350 168 L347 220 M368 168 L372 220" stroke="#a88a5a" stroke-width="7" stroke-linecap="round"/><path d="M340 221 h12 M366 221 h13" stroke="#a88a5a" stroke-width="4" stroke-linecap="round"/><ellipse cx="358" cy="150" rx="30" ry="25" fill="#7a5a3a"/><path d="M334 146 l-4 6 M340 158 l-3 7 M352 166 l-1 7 M366 166 l1 7 M378 158 l3 6 M346 140 q4 4 8 0 M360 136 q4 4 8 0" stroke="#5a4028" stroke-width="2" fill="none"/><path d="M374 134 Q386 110 382 72" stroke="#7a5a3a" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="383" cy="68" r="6.5" fill="#6b4e32"/><circle cx="385" cy="66.5" r="1.3" fill="#111"/><path d="M388 67 l6 2 -6 2 z" fill="#c9b48a"/>'],
  ["korora", "Kororā", 120, GROUND_BOX, '<ellipse cx="318" cy="221" rx="10" ry="2.5" fill="rgba(0,0,0,.18)"/><ellipse cx="318" cy="205" rx="10" ry="15" fill="#4f6f95"/><ellipse cx="320" cy="208" rx="6" ry="11" fill="#fff"/><circle cx="321" cy="191" r="6.5" fill="#4f6f95"/><circle cx="323" cy="190" r="1.3" fill="#111"/><path d="M326 191 l5 1 -5 1.5 z" fill="#333"/><path d="M309 202 q-5 6 -3 12" stroke="#3f5a7a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M314 220 h-5 M322 220 h5" stroke="#f2b3a0" stroke-width="2.4" stroke-linecap="round"/>'],
  ["hoiho", "Hoiho", 160, GROUND_BOX, '<ellipse cx="318" cy="221" rx="12" ry="3" fill="rgba(0,0,0,.18)"/><ellipse cx="318" cy="201" rx="12" ry="19" fill="#5e6f80"/><ellipse cx="321" cy="205" rx="7.5" ry="14" fill="#fff"/><circle cx="321" cy="183" r="8" fill="#9aa7b4"/><path d="M313 182 Q321 176 329 182" stroke="#f2d24a" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="324" cy="181" r="1.8" fill="#f2d24a"/><circle cx="324" cy="181" r=".9" fill="#111"/><path d="M328 184 l6 1.5 -6 1.6 z" fill="#d98a5a"/><path d="M307 198 q-6 8 -3 14" stroke="#4b5b6a" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M313 220 h-6 M323 220 h6" stroke="#f2a7b0" stroke-width="2.6" stroke-linecap="round"/>'],
  ["tarapunga", "Tarāpunga", 100, GROUND_BOX, '<ellipse cx="318" cy="221" rx="11" ry="2.5" fill="rgba(0,0,0,.18)"/><path d="M315 208 L314 221 M321 208 L323 221" stroke="#d2232a" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="317" cy="200" rx="13" ry="9" fill="#fff"/><path d="M304 198 Q316 190 330 197 L322 204 Q312 204 304 198 Z" fill="#b9c3cc"/><path d="M302 197 l-5 2 5 2 z" fill="#1d1d22"/><circle cx="330" cy="191" r="6" fill="#fff"/><circle cx="331.5" cy="190" r="1.4" fill="#111"/><circle cx="331.5" cy="190" r="2.4" fill="none" stroke="#d2232a" stroke-width=".8"/><path d="M335 191 l7 1.4 -7 1.6 z" fill="#d2232a"/>'],
  ["torea", "Tōrea", 100, GROUND_BOX, '<ellipse cx="318" cy="221" rx="11" ry="2.5" fill="rgba(0,0,0,.18)"/><path d="M315 207 L314 221 M321 207 L323 221" stroke="#f0a7b0" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="317" cy="199" rx="13" ry="9" fill="#141418"/><circle cx="330" cy="191" r="6" fill="#141418"/><circle cx="332" cy="190" r="1.8" fill="#e8121f"/><path d="M335 191 L350 195 L335 194 Z" fill="#f2671f"/>'],
  ["toroa", "Toroa", 200, FLY_BOX, '<g class="st-fly"><path d="M142 36 Q120 24 96 30 Q120 30 136 42 Z M146 36 Q168 22 190 26 Q168 30 152 42 Z" fill="#2b2b30"/><ellipse cx="144" cy="40" rx="15" ry="6" fill="#fff"/><path d="M129 40 l-6 -2 l0 5 z" fill="#2b2b30"/><circle cx="157" cy="37.5" r="4.5" fill="#fff"/><circle cx="158.5" cy="36.5" r="1" fill="#111"/><path d="M161 37.5 l8 1.5 -8 1.5 z" fill="#f2b3a0"/></g>'],
  ["takapu", "Tākapu", 160, FLY_BOX, '<g class="st-fly"><path d="M140 40 Q126 26 110 28 Q124 32 134 44 Z M148 40 Q162 26 178 28 Q164 32 154 44 Z" fill="#fff" stroke="#d6dbe2" stroke-width="1"/><path d="M110 28 l8 2 -5 2 z M178 28 l-8 2 5 2 z" fill="#111"/><ellipse cx="144" cy="42" rx="13" ry="5.5" fill="#fff"/><path d="M131 42 l-7 -3 v6 z" fill="#111"/><circle cx="156" cy="40" r="4.5" fill="#f3e2a0"/><circle cx="157.5" cy="39" r="1" fill="#111"/><path d="M160 40 L169 41.5 L160 42.5 Z" fill="#9aa1ab"/></g>']
];
BIRDS.forEach(([id, name, price, box, art]) => ST_ITEMS.push({ id: "bird_" + id, slot: "bird", name: name, price: price, box: box, art: art }));
// birds are drawn small and scaled up around where they sit or stand
function stBird(id) {
  const it = id && ST_BY_ID[id];
  if (!it || !it.art) return "";
  const at = it.id === "bird_moa" ? [360, 222, 1.12, 0] : it.box === PERCH_BOX ? [140, 86, 1.55, 12] : it.box === FLY_BOX ? [144, 38, 1.4, 0] : [318, 222, 1.6, 0];
  return '<g transform="translate(' + (at[0] + at[3]) + ' ' + at[1] + ') scale(' + at[2] + ') translate(' + (-at[0]) + ' ' + (-at[1]) + ')">' + it.art + '</g>';
}

/* ================= more gear (December 2026) ================= */
// new slots, placed in the shop order below
Object.assign(ST_SLOTS, {
  face: { label: "Face", tab: "para" },
  beard: { label: "Facial hair", tab: "para" },
  ears: { label: "Earrings", tab: "para" },
  teeth: { label: "Smile", tab: "para" },
  badge: { label: "Badges", tab: "para" },
  horn: { label: "Horn", tab: "amb", need: true },
  sky: { label: "Weather and time of day", tab: "scene" },
  sdoor: { label: "Garage door", tab: "station" },
  ssign: { label: "Station sign", tab: "station" },
  sboard: { label: "Whiteboard", tab: "station" },
  scab: { label: "Trophy cabinet", tab: "station" },
  scoffee: { label: "Kitchen", tab: "station" },
  slounge: { label: "Lounge", tab: "station" },
  title: { label: "Your title", tab: "station" },
  freeze: { label: "Streak freeze", tab: "station" }
});
["hair", "hat", "eyes", "mask", "face", "beard", "ears", "teeth", "top", "legs", "feet", "laces", "neck", "taonga", "badge", "hand", "music", "gloves", "back",
 "vehicle", "livery", "lights", "wheels", "decal", "roof", "glow", "flag", "horn",
 "bg", "sky", "buddy", "bird",
 "ssign", "sdoor", "sboard", "scab", "scoffee", "slounge", "title", "freeze"].forEach(k => {
  if (!ST_SLOTS[k]) return;
  const v = ST_SLOTS[k]; delete ST_SLOTS[k]; ST_SLOTS[k] = v;
});
Object.keys(ST_SLOTS).forEach(k => { if (ST_SLOTS[k].tab === "theatre") { const v = ST_SLOTS[k]; delete ST_SLOTS[k]; ST_SLOTS[k] = v; } });

/* ---------- the paramedic ---------- */
const LEI = [[78, 204], [75, 218], [77, 232], [83, 245], [91, 255], [100, 260], [109, 255], [117, 245], [123, 232], [125, 218], [122, 204]];
function badgePin(fill, ring, inner) { return '<g transform="translate(130 246)"><path d="M-7 10 L-11 26 L-3 22 L0 28 L3 22 L11 26 L7 10 Z" fill="#2f7fd8"/><circle r="14" fill="' + fill + '" stroke="' + ring + '" stroke-width="2.5"/>' + inner + '</g>'; }
const CHEEKBAND = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')">' + RAINBOW6.map((c, i) => '<rect x="-12" y="' + (i * 3.4 - 10) + '" width="24" height="3.6" rx="1.4" fill="' + c + '"/>').join("") + '</g>';
function sparkle(x, y, r, c) { return '<path d="M' + x + ' ' + (y - r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + ' Z" fill="' + c + '"/>'; }

ST_ITEMS.push(
  /* hats */
  { id: "hardhat", slot: "hat", name: "Hard hat", price: 120, svg: '<path d="M34 52 Q34 -14 100 -16 Q166 -14 166 52 Z" fill="#f6c90e"/><path d="M100 -16 V46 M76 -10 Q71 20 74 48 M124 -10 Q129 20 126 48" stroke="#d9a514" stroke-width="5" fill="none"/><path d="M20 50 H180 Q184 61 172 63 H28 Q16 61 20 50 Z" fill="#e6b800"/><rect x="85" y="14" width="30" height="16" rx="3" fill="#fff" opacity=".9"/><path d="M93 22 h14 M100 16 v12" stroke="#1f7a4d" stroke-width="3.4"/>' },
  { id: "bushhat", slot: "hat", name: "Bush hat", price: 100, svg: '<path d="M52 44 Q50 -14 100 -16 Q150 -14 148 44 Z" fill="#6b5a3e"/><path d="M52 28 Q100 20 148 28 L149 42 Q100 34 51 42 Z" fill="#3a2f22"/><path d="M6 54 Q18 36 52 40 Q100 33 148 40 Q182 36 194 54 Q178 64 148 57 Q100 50 52 57 Q22 64 6 54 Z" fill="#5a4a32"/><path d="M100 -16 Q95 2 100 18" stroke="#56482f" stroke-width="3" fill="none"/>' },
  { id: "tinfoil", slot: "hat", name: "Tinfoil hat", price: 60, svg: '<path d="M38 54 L68 -4 L86 6 L100 -50 L114 6 L132 -6 L162 54 Z" fill="url(#stChrome)" stroke="#8a929c" stroke-width="2" stroke-linejoin="round"/><path d="M56 34 L78 22 L96 38 L112 20 L130 34 L148 28 M68 -4 L84 24 M132 -6 L118 26 M100 -50 L100 6" stroke="#9aa3ad" stroke-width="2" fill="none"/><path d="M80 10 L92 -12" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>' },
  { id: "chef", slot: "hat", name: "Chef's hat", price: 100, svg: '<path d="M46 54 L50 16 H150 L154 54 Z" fill="#fff" stroke="#d6dbe2" stroke-width="2"/><path d="M48 22 Q18 -6 50 -30 Q60 -60 92 -46 Q106 -72 132 -50 Q170 -50 160 -18 Q182 4 152 22 Z" fill="#fff" stroke="#d6dbe2" stroke-width="2.5"/><path d="M76 -8 Q80 6 78 18 M104 -14 Q106 4 104 18 M130 -8 Q128 6 130 18" stroke="#e3e7ec" stroke-width="2.5" fill="none"/>' },
  { id: "gradcap", slot: "hat", name: "Graduation cap", price: 300, svg: '<path d="M42 52 Q42 16 100 12 Q158 16 158 52 Z" fill="#1d1d24"/><path d="M100 -24 L190 6 L100 34 L10 6 Z" fill="#2a2a33" stroke="#111" stroke-width="2"/><circle cx="100" cy="5" r="4.5" fill="#d9a514"/><path d="M100 5 Q150 9 166 20 L168 52" stroke="#d9a514" stroke-width="3" fill="none"/><path d="M162 50 h12 l-2 18 h-8 z" fill="#f6c90e"/>' },
  { id: "bikehelmet", slot: "hat", name: "Bike helmet", price: 120, svg: '<path d="M38 60 Q44 130 92 168 M162 60 Q156 130 108 168" stroke="#2b2b33" stroke-width="2.5" fill="none"/><path d="M28 60 Q24 -12 100 -16 Q176 -12 172 60 Q100 42 28 60 Z" fill="#2f7fd8"/><path d="M54 4 Q76 -10 92 -11 L88 18 Z M108 -11 Q124 -10 146 4 L112 18 Z" fill="#14305e"/><path d="M40 32 Q100 12 160 32" stroke="#fff" stroke-width="4" fill="none"/><path d="M170 50 Q186 54 188 62 Q176 64 168 60 Z" fill="#14305e"/>' },
  /* face paint and moustaches */
  { id: "cheekstripe", slot: "face", name: "Rainbow cheek stripes", price: 60, svg: CHEEKBAND(62, 124, -18) + CHEEKBAND(138, 124, 18) },
  { id: "glitter", slot: "face", name: "Glitter", price: 60, svg: sparkle(58, 106, 6, "#f6c90e") + sparkle(68, 120, 4, "#ff5fa2") + sparkle(52, 122, 3, "#38c6f4") + sparkle(142, 106, 6, "#f6c90e") + sparkle(132, 120, 4, "#ff5fa2") + sparkle(148, 122, 3, "#38c6f4") + sparkle(62, 96, 2.5, "#fff") + sparkle(138, 96, 2.5, "#fff") },
  { id: "zinc", slot: "face", name: "Sunscreen nose", price: 40, svg: '<path d="M91 100 Q100 94 109 100 L113 126 Q100 133 87 126 Z" fill="#fff" opacity=".96"/><path d="M60 118 l12 -2 M128 116 l12 2" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>' },
  { id: "handlebar", slot: "beard", name: "Handlebar moustache", price: 80, svg: '<path transform="translate(0 -5)" d="M100 138 Q86 128 72 134 Q60 139 57 128 Q53 142 70 145 Q86 147 100 142 Q114 147 130 145 Q147 142 143 128 Q140 139 128 134 Q114 128 100 138 Z" fill="#3a2a20"/>' },
  { id: "walrus", slot: "beard", name: "Walrus moustache", price: 80, svg: '<path d="M68 132 Q100 118 132 132 Q140 152 129 160 Q119 148 100 150 Q81 148 71 160 Q60 152 68 132 Z" fill="#6b5a4a"/><path d="M80 138 L78 154 M90 136 L89 150 M110 136 L111 150 M120 138 L122 154" stroke="#4e4134" stroke-width="2" stroke-linecap="round"/>' },
  /* earrings hang from the lobes at about (30, 140) and (169, 139) */
  { id: "studs", slot: "ears", name: "Silver studs", price: 40, svg: '<circle cx="30" cy="139" r="3.6" fill="url(#stChrome)" stroke="#6f7884" stroke-width="1"/><circle cx="169" cy="138" r="3.6" fill="url(#stChrome)" stroke="#6f7884" stroke-width="1"/>' },
  { id: "diamonds", slot: "ears", name: "Diamond studs", price: 200, svg: () => [[30, 139], [169, 138]].map(([x, y]) => stStar(x, y, 6, "#e8fbff", 4, 0.38, -90) + '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="#bff3ff" stroke="#7fd3ff" stroke-width="1"/>').join("") },
  { id: "hoops", slot: "ears", name: "Gold hoops", price: 120, svg: '<circle cx="29" cy="150" r="11" fill="none" stroke="url(#stGold)" stroke-width="3.4"/><circle cx="170" cy="149" r="11" fill="none" stroke="url(#stGold)" stroke-width="3.4"/>' },
  { id: "raindrops", slot: "ears", name: "Rainbow drops", price: 100, svg: () => [[30, 139], [169, 138]].map(([x, y]) => '<path d="M' + x + ' ' + y + ' V' + (y + 8) + '" stroke="#b9c2cc" stroke-width="1.6"/><path d="M' + x + ' ' + (y + 8) + ' Q' + (x + 7) + ' ' + (y + 18) + ' ' + x + ' ' + (y + 24) + ' Q' + (x - 7) + ' ' + (y + 18) + ' ' + x + ' ' + (y + 8) + ' Z" fill="url(#stRainbowH)" stroke="#8a4bd0" stroke-width="1"/>').join("") },
  /* the smile: upper teeth sit at about x 76-126, y 142-149 */
  { id: "goldtooth", slot: "teeth", name: "Gold tooth", price: 150, crop: "74 114 56 56", svg: '<path d="M107.5 142.6 H116.5 V147.8 Q112 150.6 107.5 147.8 Z" fill="url(#stGold)" stroke="#a87a0a" stroke-width=".8"/><path d="M109.4 143.8 V147" stroke="#fff8c8" stroke-width="1.3" stroke-linecap="round"/>' },
  /* tops */
  { id: "bushshirt", slot: "top", name: "Bush shirt", price: 150, svg: stSleeves("url(#stCheck)", true, 32) + '<path d="M38 286 L35 294 M162 286 L165 294" stroke="#1d1d24" stroke-width="12"/>' + stTorso("url(#stCheck)", '<path d="M80 198 L100 226 L120 198 L112 194 L100 210 L88 194 Z" fill="#1d1d24"/><path d="M100 226 V322" stroke="#1d1d24" stroke-width="3"/><g fill="#1d1d24"><circle cx="100" cy="246" r="3"/><circle cx="100" cy="270" r="3"/><circle cx="100" cy="294" r="3"/></g><rect x="56" y="236" width="28" height="22" rx="3" fill="url(#stCheck)" stroke="#1d1d24" stroke-width="2.5"/>') },
  { id: "wetsuit", slot: "top", name: "Wetsuit", price: 200, svg: stSleeves("#17171c", true, 30) + '<path d="M37 284 L35 292 M163 284 L165 292" stroke="#2f7fd8" stroke-width="10"/>' + stTorso("#17171c", '<path d="M50 210 L74 198 Q100 208 126 198 L150 210 L154 236 Q100 226 46 236 Z" fill="#2f7fd8"/><path d="M76 199 Q100 210 124 199" stroke="#2f7fd8" stroke-width="6" fill="none"/><path d="M100 206 V300" stroke="#3a3a44" stroke-width="3"/><rect x="96" y="296" width="8" height="10" rx="2" fill="#b9bfc6"/>') },
  { id: "footy", slot: "top", name: "Football top", price: 150, svg: stSleeves("#f7f7f4") + '<path d="M46 256 L44 264 M154 256 L156 264" stroke="#1d1d24" stroke-width="30" stroke-linecap="round"/>' + stTorso("#f7f7f4", '<path d="M76 199 Q100 216 124 199" stroke="#1d1d24" stroke-width="6" fill="none"/><text x="100" y="296" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="56" fill="#1d1d24">10</text><path d="M42 232 L46 322 M158 232 L154 322" stroke="#1d1d24" stroke-width="5"/>') },
  { id: "matariki", slot: "top", name: "Matariki jumper", price: 180, svg: () => {
      let stars = "";
      [[86, 262, 7], [100, 252, 6], [113, 260, 7], [94, 276, 5], [108, 276, 6], [120, 274, 4.5], [80, 280, 4], [100, 290, 5], [116, 290, 4]].forEach(([x, y, r]) => { stars += stStar(x, y, r, "#fff6a8"); });
      return stSleeves("#1c2a5c", true, 32) + '<path d="M38 286 L35 294 M162 286 L165 294" stroke="#fff" stroke-width="10"/>' + stTorso("#1c2a5c", '<path d="M42 232 L54 222 L66 232 L78 222 L90 232 L102 222 L114 232 L126 222 L138 232 L150 222 L158 230" stroke="#fff" stroke-width="5" fill="none"/><path d="M44 312 L56 302 L68 312 L80 302 L92 312 L104 302 L116 312 L128 302 L140 312 L152 302 L156 308" stroke="#8a62d9" stroke-width="5" fill="none"/>' + CREW + stars);
    } },
  { id: "labcoat", slot: "top", name: "Lab coat", price: 120, svg: stSleeves("#fbfbf8", true, 34) + '<path d="M36 284 L34 294 M164 284 L166 294" stroke="#e3e7ec" stroke-width="12"/>' + stTorso("#8ec1e8", vNeck()) + '<path d="M74 198 L94 252 L98 386 L34 386 L39 236 Q37 220 46 210 Z" fill="#fbfbf8" stroke="#d6dbe2" stroke-width="2"/><path d="M126 198 L106 252 L102 386 L166 386 L161 236 Q163 220 154 210 Z" fill="#fbfbf8" stroke="#d6dbe2" stroke-width="2"/><path d="M74 198 L86 240 L76 236 Z M126 198 L114 240 L124 236 Z" fill="#e3e7ec"/><rect x="122" y="276" width="26" height="28" rx="2" fill="none" stroke="#d6dbe2" stroke-width="2"/><rect x="128" y="266" width="5" height="18" rx="2" fill="#2557d6"/><rect x="136" y="268" width="5" height="16" rx="2" fill="#e03a2f"/>' },
  { id: "flightsuit", slot: "top", name: "Flight suit", price: 300, svg: stSleeves("#2b3a55", true, 32) + '<path d="M38 286 L35 294 M162 286 L165 294" stroke="#1f2a40" stroke-width="12"/>' + stTorso("#2b3a55", '<path d="M82 198 L100 220 L118 198" stroke="#1f2a40" stroke-width="5" fill="none"/><path d="M100 220 V322" stroke="#b9bfc6" stroke-width="3"/><rect x="58" y="238" width="32" height="12" rx="2" fill="#1f2a40"/><text x="74" y="247" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="7" fill="#fff">MEDIC</text><g transform="translate(126 244)"><circle r="12" fill="#e03a2f"/><path d="M0 -7 V7 M-6 -3.5 L6 3.5 M6 -3.5 L-6 3.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g><rect x="58" y="270" width="26" height="22" rx="3" fill="#24324b"/><rect x="116" y="270" width="26" height="22" rx="3" fill="#24324b"/>') },
  /* in hand */
  { id: "oxygen", slot: "hand", name: "Oxygen cylinder", price: 80, svg: '<g transform="rotate(-8 167 306)"><rect x="153" y="270" width="28" height="100" rx="11" fill="#2a2a30"/><path d="M153 292 V281 Q153 270 167 270 Q181 270 181 281 V292 Z" fill="#f4f4f0"/><rect x="161" y="254" width="12" height="18" rx="2" fill="#9aa0a8"/><circle cx="181" cy="260" r="6" fill="#c7ccd2" stroke="#8a9099" stroke-width="1.5"/><rect x="157" y="318" width="20" height="26" rx="2" fill="#fff" opacity=".85"/><path d="M160 326 h14 M160 334 h10" stroke="#2a2a30" stroke-width="2"/></g>' },
  { id: "bvm", slot: "hand", name: "Bag-valve-mask", price: 80, svg: '<g transform="rotate(-20 167 306)"><ellipse cx="167" cy="276" rx="16" ry="30" fill="#f2a33a" stroke="#c97c16" stroke-width="2"/><rect x="161" y="240" width="12" height="10" rx="2" fill="#5b8fd8"/><path d="M151 236 Q167 220 183 236 L178 244 H156 Z" fill="#cfe6f7" stroke="#6aa3d4" stroke-width="2"/><rect x="160" y="304" width="14" height="24" rx="3" fill="#5b8fd8"/></g>' },
  { id: "splint", slot: "hand", name: "Splint", price: 60, svg: '<g transform="rotate(-25 167 306)"><rect x="159" y="222" width="17" height="124" rx="4" fill="#f39a1e" stroke="#c97c16" stroke-width="2"/><path d="M167.5 228 V340" stroke="#2f7fd8" stroke-width="4" stroke-dasharray="10 8"/></g>' },
  { id: "tea", slot: "hand", name: "Cup of tea", price: 40, svg: '<path d="M182 288 Q195 290 193 302 Q191 313 182 311" stroke="#c9c9d3" stroke-width="4.5" fill="none"/><path d="M151 280 H183 V316 Q183 325 174 325 H160 Q151 325 151 316 Z" fill="#fbfbf8" stroke="#c9c9d3" stroke-width="2"/><path d="M160 272 q-4 -8 2 -14 M172 272 q-4 -8 2 -14" stroke="#c9c9d3" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M160 280 V292" stroke="#c49a6c" stroke-width="1.6"/><rect x="155" y="291" width="10" height="11" rx="1" fill="#f6c90e"/>' },
  { id: "pie", slot: "hand", name: "Pie from the dairy", price: 50, svg: '<path d="M140 292 Q142 306 152 312 H184 Q194 306 196 292 Z" fill="#c4873e"/><ellipse cx="168" cy="291" rx="28" ry="10" fill="#d9a35a"/><path d="M144 289 Q168 276 192 289" stroke="#b5762e" stroke-width="3" fill="none"/><path d="M158 287 l4 -3 M168 284 v-4 M178 287 l-4 -3" stroke="#8a5320" stroke-width="2"/><path d="M152 270 q-4 -8 2 -13 M184 270 q-4 -8 2 -13" stroke="#e3e7ec" stroke-width="2.5" fill="none" stroke-linecap="round"/>' },
  { id: "fishing", slot: "hand", name: "Fishing rod", price: 150, svg: '<path d="M170 314 L226 158" stroke="#3a2a1a" stroke-width="4" stroke-linecap="round"/><path d="M226 158 Q236 230 230 300" stroke="#cfd6d9" stroke-width="1.3" fill="none"/><circle cx="160" cy="300" r="9" fill="#9aa0a8" stroke="#5b6068" stroke-width="2"/><g transform="translate(230 312) rotate(80)"><ellipse rx="13" ry="6" fill="#4a9fd8"/><path d="M11 0 L20 -6 V6 Z" fill="#4a9fd8"/><circle cx="-7" cy="-1.5" r="1.6" fill="#111"/></g>' },
  { id: "hangi", slot: "hand", name: "Hāngī basket", price: 120, svg: '<path d="M134 290 Q168 258 202 290" stroke="#7a7f88" stroke-width="3" fill="none"/><path d="M140 290 Q148 272 164 282 Q174 266 194 288 Z" fill="url(#stChrome)" stroke="#8a929c" stroke-width="1.2"/><ellipse cx="160" cy="288" rx="10" ry="5" fill="#c97c3a"/><ellipse cx="180" cy="287" rx="8" ry="5" fill="#e6c08a"/><path d="M134 290 H202 L196 326 H140 Z" fill="rgba(120,125,135,.12)" stroke="#7a7f88" stroke-width="3"/><path d="M146 290 L148 326 M158 290 V326 M170 290 V326 M182 290 V326 M194 290 L192 326 M136 302 H200 M138 314 H198" stroke="#9aa0a8" stroke-width="1.6"/>' },
  { id: "rugbyball", slot: "hand", name: "Rugby ball", price: 80, svg: '<g transform="rotate(-30 170 296)"><ellipse cx="170" cy="296" rx="31" ry="19" fill="#f4f1e8" stroke="#c9c2ae" stroke-width="2"/><path d="M142 290 Q170 280 198 290" stroke="#2557d6" stroke-width="4" fill="none"/><path d="M142 302 Q170 312 198 302" stroke="#e03a2f" stroke-width="4" fill="none"/><path d="M164 292 v8 M170 292 v8 M176 292 v8" stroke="#8a7f66" stroke-width="2"/></g>' },
  { id: "selfie", slot: "hand", name: "Selfie stick", price: 100, svg: '<path d="M170 312 L212 196" stroke="#2b2b33" stroke-width="5" stroke-linecap="round"/><g transform="rotate(20 214 184)"><rect x="199" y="158" width="30" height="52" rx="5" fill="#1d1d24"/><rect x="203" y="164" width="22" height="40" rx="3" fill="#7cc8ff"/><circle cx="214" cy="178" r="6" fill="#f1b08f"/><path d="M206 204 Q214 190 222 204 Z" fill="#1d1d24"/></g>' },
  /* neck */
  { id: "sharktooth", slot: "neck", name: "Shark tooth necklace", price: 100, svg: CORD + '<rect x="92" y="244" width="16" height="7" rx="2" fill="#3b2416"/><path d="M91 250 L109 250 L100 282 Z" fill="#fbf6e6" stroke="#c9bfa0" stroke-width="1.5"/><path d="M94 254 L100 274" stroke="#e8dfc4" stroke-width="2"/>' },
  { id: "whistle", slot: "neck", name: "Whistle", price: 40, svg: '<path d="M82 200 L96 262 M118 200 L104 262" stroke="#e8423f" stroke-width="4" stroke-linecap="round"/><path d="M90 262 H114 Q123 262 123 273 Q123 284 112 284 H97 Q88 284 88 273 Z" fill="url(#stChrome)" stroke="#6f7884" stroke-width="1.5"/><rect x="84" y="262" width="12" height="8" fill="#b9c2cc" stroke="#6f7884" stroke-width="1"/><circle cx="108" cy="274" r="4" fill="#6f7884"/>' },
  { id: "lei", slot: "neck", name: "Lei", price: 80, svg: () => LEI.map(([x, y], i) => { const c = ["#ff5fa2", "#ffd23f", "#fff", "#f39a1e"][i % 4]; return '<g transform="translate(' + x + ' ' + y + ')"><circle r="7.5" fill="' + c + '"/><circle cx="-4" cy="-3" r="3.4" fill="' + c + '" stroke="rgba(0,0,0,.12)"/><circle cx="4" cy="-3" r="3.4" fill="' + c + '" stroke="rgba(0,0,0,.12)"/><circle r="2.4" fill="#e8b80a"/></g>'; }).join("") },
  { id: "headphones", slot: "neck", name: "Headphones", price: 120, svg: '<path d="M64 208 Q100 238 136 208" stroke="#2b2b33" stroke-width="7" fill="none"/><rect x="50" y="194" width="24" height="32" rx="10" fill="#8a4bd0"/><rect x="126" y="194" width="24" height="32" rx="10" fill="#8a4bd0"/><rect x="55" y="199" width="14" height="22" rx="6" fill="#5e2fa6"/><rect x="131" y="199" width="14" height="22" rx="6" fill="#5e2fa6"/>' },
  { id: "dogtag", slot: "neck", name: "Medical alert tag", price: 60, svg: '<path d="M80 200 Q84 236 100 254 Q116 236 120 200" stroke="#b9c2cc" stroke-width="2.6" stroke-dasharray="2.5 2" fill="none"/><rect x="88" y="252" width="24" height="32" rx="6" fill="url(#stChrome)" stroke="#6f7884" stroke-width="1.5"/><path d="M100 259 v16 M93 263 l14 8 M107 263 l-14 8" stroke="#e03a2f" stroke-width="4" stroke-linecap="round"/>' },
  /* shoes */
  { id: "hiking", slot: "feet", name: "Hiking boots", price: 120, laces: true, lacesY: 392, svg: bootShape("#7a4b23", 380) + '<rect x="58" y="378" width="42" height="9" rx="3" fill="#5a3518"/><rect x="100" y="378" width="42" height="9" rx="3" fill="#5a3518"/>' + soles("#3a2a1a") },
  { id: "skates", slot: "feet", name: "Roller skates", price: 200, laces: true, lacesY: 396, svg: bootShape("#ff9ec7", 388) + '<rect x="40" y="426" width="60" height="6" rx="3" fill="#c9c9d3"/><rect x="100" y="426" width="60" height="6" rx="3" fill="#c9c9d3"/><g fill="#ffd23f" stroke="#d9a514" stroke-width="2"><circle cx="52" cy="437" r="6"/><circle cx="88" cy="437" r="6"/><circle cx="112" cy="437" r="6"/><circle cx="148" cy="437" r="6"/></g><rect x="36" y="420" width="8" height="10" rx="3" fill="#e03a2f"/><rect x="156" y="420" width="8" height="10" rx="3" fill="#e03a2f"/>' },
  { id: "flippers", slot: "feet", name: "Flippers", price: 100, svg: '<path d="M58 400 H98 V428 L92 442 H30 Q26 432 44 424 L52 410 Z M142 400 H102 V428 L108 442 H170 Q174 432 156 424 L148 410 Z" fill="#ffd23f" stroke="#d9a514" stroke-width="2"/><path d="M46 426 L50 440 M58 422 L62 440 M70 422 L74 440 M154 426 L150 440 M142 422 L138 440 M130 422 L126 440" stroke="#d9a514" stroke-width="2"/>' },
  { id: "moonboots", slot: "feet", name: "Moon boots", price: 150, svg: '<path d="M52 370 H100 V434 H40 Q28 434 30 420 Q32 404 52 398 Z M148 370 H100 V434 H160 Q172 434 170 420 Q168 404 148 398 Z" fill="#e8eef3" stroke="#b9c2cc" stroke-width="2"/><path d="M52 384 H100 M52 398 H100 M100 384 H148 M100 398 H148" stroke="#8a62d9" stroke-width="5"/><rect x="30" y="428" width="70" height="10" rx="4" fill="#5e2fa6"/><rect x="100" y="428" width="70" height="10" rx="4" fill="#5e2fa6"/>' },
  /* on the back */
  { id: "pack", slot: "back", name: "Tramping pack", price: 150, svg: '<rect x="34" y="150" width="132" height="168" rx="24" fill="#e8423f"/><rect x="40" y="128" width="120" height="30" rx="14" fill="#2e7d4f"/><path d="M48 136 H152 M48 150 H152" stroke="#256a42" stroke-width="2"/>', front: '<path d="M70 202 Q62 250 66 302 M130 202 Q138 250 134 302" stroke="#2b2b33" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M66 262 H134" stroke="#2b2b33" stroke-width="5"/><rect x="94" y="256" width="12" height="12" rx="2" fill="#7a7f88"/>' },
  { id: "responsekit", slot: "back", name: "Response kit", price: 120, svg: "", front: '<path d="M126 200 L60 318" stroke="#2b2b33" stroke-width="7"/><rect x="16" y="300" width="72" height="54" rx="10" fill="#e03a2f"/><rect x="16" y="300" width="72" height="14" rx="7" fill="#c42e25"/><path d="M52 318 v26 M39 331 h26" stroke="#fff" stroke-width="6"/><rect x="20" y="336" width="64" height="4" fill="#d8f02c"/>' },
  { id: "jetpack", slot: "back", name: "Jetpack", price: 600, svg: '<g class="st-glow"><path d="M30 314 Q44 362 44 392 Q50 362 60 314 Z M140 314 Q150 362 156 392 Q156 362 170 314 Z" fill="#f39a1e"/><path d="M38 314 Q45 346 45 366 Q50 346 52 314 Z M148 314 Q150 346 155 366 Q155 346 162 314 Z" fill="#fff36b"/></g><rect x="22" y="196" width="44" height="122" rx="20" fill="url(#stChrome)" stroke="#6f7884" stroke-width="2"/><rect x="134" y="196" width="44" height="122" rx="20" fill="url(#stChrome)" stroke="#6f7884" stroke-width="2"/><rect x="26" y="300" width="36" height="16" rx="4" fill="#3a3d43"/><rect x="138" y="300" width="36" height="16" rx="4" fill="#3a3d43"/>' },
  { id: "parachute", slot: "back", name: "Parachute", price: 300, svg: '<rect x="32" y="186" width="136" height="146" rx="18" fill="#2f7fd8"/><rect x="40" y="172" width="120" height="24" rx="10" fill="#ffd23f"/>', front: '<path d="M68 202 L60 326 M132 202 L140 326 M60 266 H140" stroke="#ffd23f" stroke-width="7" fill="none"/><rect x="92" y="258" width="16" height="16" rx="3" fill="#7a7f88"/><path d="M122 276 q16 -2 16 11 q0 13 -16 11" stroke="#e03a2f" stroke-width="5" fill="none"/>' },
  /* badges: earned in the app, never bought */
  { id: "badge_first", slot: "badge", name: "First shift", price: 0, badge: true, svg: badgePin("#d98c4a", "#9a5a22", '<path d="M0 -8 l2.4 5 5.4.7 -4 3.8 1 5.4 -4.8 -2.6 -4.8 2.6 1 -5.4 -4 -3.8 5.4 -.7z" fill="#fff3d6"/>') },
  { id: "badge_ten", slot: "badge", name: "Ten done", price: 0, badge: true, svg: badgePin("url(#stChrome)", "#6f7884", '<text y="5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="13" fill="#2b2b33">10</text>') },
  { id: "badge_weak", slot: "badge", name: "Weak spot cleared", price: 0, badge: true, svg: badgePin("#e03a2f", "#a81e1e", '<circle r="8.5" fill="#fff"/><circle r="5.5" fill="#e03a2f"/><circle r="2.4" fill="#fff"/>') },
  { id: "badge_all", slot: "badge", name: "Full set", price: 0, badge: true, svg: badgePin("url(#stGold)", "#a87a0a", '<path d="M-6 0 L-1.5 5 L7 -5" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>') },
  /* buddies */
  { id: "tuatara", slot: "buddy", name: "Tuatara", price: 250 },
  { id: "petwalrus", slot: "buddy", name: "Pet walrus", price: 350 },
  { id: "stubble", slot: "beard", name: "Stubble", price: 40, svg: '<path d="M36 122 Q34 165 62 188 Q82 204 101 204 Q122 204 140 188 Q168 165 165 122 Q150 136 132 134 Q116 128 101 131 Q86 128 70 134 Q52 136 36 122 Z M66 147 Q101 128 136 147 Q101 166 66 147 Z" fill="#3b2b22" opacity=".38" fill-rule="evenodd"/>' },
  { id: "pencil", slot: "beard", name: "Pencil moustache", price: 50, svg: '<path d="M73 137 Q88 129 99 133 M103 133 Q114 129 129 137" stroke="#2b1d15" stroke-width="3" fill="none" stroke-linecap="round"/>' },
  { id: "soulpatch", slot: "beard", name: "Soul patch", price: 40, svg: '<path d="M94 160 Q101 157 108 160 L104 175 Q101 178 98 175 Z" fill="#3a2a20"/>' },
  { id: "goatee", slot: "beard", name: "Goatee", price: 70, svg: '<path d="M70 137 Q101 124 132 137 Q118 133 101 136 Q84 133 70 137 Z" fill="#3a2a20"/><path d="M70 139 Q64 154 80 164 M132 139 Q138 154 122 164" stroke="#3a2a20" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M80 162 Q101 156 122 162 Q124 192 101 204 Q78 192 80 162 Z" fill="#3a2a20"/>' },
  { id: "horseshoe", slot: "beard", name: "Horseshoe moustache", price: 80, svg: '<path d="M64 136 Q101 120 138 136 L140 176 Q140 182 134 182 L130 182 Q128 150 120 142 Q101 137 82 142 Q74 150 72 182 L68 182 Q62 182 62 176 Z" fill="#2f2219"/>' },
  { id: "chops", slot: "beard", name: "Mutton chops", price: 90, svg: '<path d="M28 96 Q26 142 50 164 Q64 172 72 152 Q74 140 90 134 Q98 132 101 134 L101 129 Q86 125 68 132 Q56 136 46 122 Q40 108 40 96 Z" fill="#4a3324"/><path transform="translate(202 0) scale(-1 1)" d="M28 96 Q26 142 50 164 Q64 172 72 152 Q74 140 90 134 Q98 132 101 134 L101 129 Q86 125 68 132 Q56 136 46 122 Q40 108 40 96 Z" fill="#4a3324"/>' },
  { id: "fullbeard", slot: "beard", name: "Full beard", price: 120, svg: '<path d="M28 108 Q24 172 58 198 Q80 216 101 216 Q124 216 146 198 Q178 172 173 108 L163 110 Q160 134 140 136 Q118 126 101 130 Q84 126 62 136 Q42 134 39 110 Z M66 147 Q101 128 136 147 Q101 166 66 147 Z" fill="#5a3b26" fill-rule="evenodd" stroke="#3e2818" stroke-width="1.5"/><path d="M52 170 q4 8 2 16 M66 186 q3 8 0 14 M84 196 q2 8 0 12 M118 196 q-2 8 0 12 M136 186 q-3 8 0 14 M150 170 q-4 8 -2 16 M44 140 q2 8 0 14 M158 140 q-2 8 0 14" stroke="#3e2818" stroke-width="1.6" fill="none" stroke-linecap="round"/>' },
  { id: "gingerbeard", slot: "beard", name: "Ginger beard", price: 120, svg: '<path d="M28 108 Q24 172 58 198 Q80 216 101 216 Q124 216 146 198 Q178 172 173 108 L163 110 Q160 134 140 136 Q118 126 101 130 Q84 126 62 136 Q42 134 39 110 Z M66 147 Q101 128 136 147 Q101 166 66 147 Z" fill="#c4622d" fill-rule="evenodd" stroke="#93451c" stroke-width="1.5"/><path d="M52 170 q4 8 2 16 M66 186 q3 8 0 14 M84 196 q2 8 0 12 M118 196 q-2 8 0 12 M136 186 q-3 8 0 14 M150 170 q-4 8 -2 16 M44 140 q2 8 0 14 M158 140 q-2 8 0 14" stroke="#93451c" stroke-width="1.6" fill="none" stroke-linecap="round"/>' },
  { id: "viking", slot: "beard", name: "Viking braids", price: 180, svg: '<path d="M28 108 Q24 172 58 198 Q80 216 101 216 Q124 216 146 198 Q178 172 173 108 L163 110 Q160 134 140 136 Q118 126 101 130 Q84 126 62 136 Q42 134 39 110 Z M66 147 Q101 128 136 147 Q101 166 66 147 Z" fill="#b5652a" fill-rule="evenodd" stroke="#7a3f17" stroke-width="1.5"/><path d="M52 170 q4 8 2 16 M66 186 q3 8 0 14 M84 196 q2 8 0 12 M118 196 q-2 8 0 12 M136 186 q-3 8 0 14 M150 170 q-4 8 -2 16 M44 140 q2 8 0 14 M158 140 q-2 8 0 14" stroke="#7a3f17" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="86" cy="212" rx="6" ry="5.5" fill="#b5652a" stroke="#7a3f17" stroke-width="1.2"/><ellipse cx="86" cy="221" rx="6" ry="5.5" fill="#b5652a" stroke="#7a3f17" stroke-width="1.2"/><ellipse cx="86" cy="230" rx="6" ry="5.5" fill="#b5652a" stroke="#7a3f17" stroke-width="1.2"/><ellipse cx="86" cy="239" rx="6" ry="5.5" fill="#b5652a" stroke="#7a3f17" stroke-width="1.2"/><ellipse cx="86" cy="248" rx="6" ry="5.5" fill="#b5652a" stroke="#7a3f17" stroke-width="1.2"/><rect x="79.5" y="254" width="13" height="5" rx="2" fill="#e8b923" stroke="#a87e10" stroke-width="1"/><path d="M82 260 l-2 8 M86 260 v9 M90 260 l2 8" stroke="#b5652a" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="116" cy="212" rx="6" ry="5.5" fill="#b5652a" stroke="#7a3f17" stroke-width="1.2"/><ellipse cx="116" cy="221" rx="6" ry="5.5" fill="#b5652a" stroke="#7a3f17" stroke-width="1.2"/><ellipse cx="116" cy="230" rx="6" ry="5.5" fill="#b5652a" stroke="#7a3f17" stroke-width="1.2"/><ellipse cx="116" cy="239" rx="6" ry="5.5" fill="#b5652a" stroke="#7a3f17" stroke-width="1.2"/><ellipse cx="116" cy="248" rx="6" ry="5.5" fill="#b5652a" stroke="#7a3f17" stroke-width="1.2"/><rect x="109.5" y="254" width="13" height="5" rx="2" fill="#e8b923" stroke="#a87e10" stroke-width="1"/><path d="M112 260 l-2 8 M116 260 v9 M120 260 l2 8" stroke="#b5652a" stroke-width="2.4" stroke-linecap="round"/>', crop: "6 70 190 200" },
  { id: "santabeard", slot: "beard", name: "Santa beard", price: 150, svg: '<path d="M28 108 Q24 172 58 198 Q80 216 101 216 Q124 216 146 198 Q178 172 173 108 L163 110 Q160 134 140 136 Q118 126 101 130 Q84 126 62 136 Q42 134 39 110 Z M66 147 Q101 128 136 147 Q101 166 66 147 Z" fill="#f7f5f0" fill-rule="evenodd"/><circle cx="38" cy="118" r="14" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="34" cy="140" r="16" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="40" cy="163" r="17" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="52" cy="183" r="18" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="68" cy="200" r="18" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="85" cy="210" r="18" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="101" cy="214" r="19" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="117" cy="210" r="18" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="134" cy="200" r="18" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="150" cy="183" r="18" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="162" cy="163" r="17" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="168" cy="140" r="16" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="164" cy="118" r="14" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="76" cy="222" r="16" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="101" cy="228" r="17" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="126" cy="222" r="16" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="88" cy="238" r="14" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="114" cy="238" r="14" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><circle cx="101" cy="246" r="12" fill="#f7f5f0" stroke="#d8d4cc" stroke-width="1"/><path d="M66 147 Q101 128 136 147 Q101 166 66 147 Z" fill="none" stroke="#e4e0d8" stroke-width="1"/><path d="M101 134 Q84 126 66 134 Q54 140 50 132 Q50 146 66 146 Q86 146 101 139 Q116 146 136 146 Q152 146 152 132 Q148 140 136 134 Q118 126 101 134 Z" fill="#ffffff" stroke="#d8d4cc" stroke-width="1.2"/>', crop: "6 70 190 190" },
  { id: "hockey", slot: "hand", name: "Hockey stick", price: 150, svg: '<g transform="rotate(-14 167 306)"><rect x="162" y="268" width="10" height="52" rx="4" fill="#26262e"/><path d="M162 276 L172 282 M162 286 L172 292 M162 296 L172 302 M162 306 L172 312" stroke="#4a4a56" stroke-width="2"/><rect x="163" y="318" width="8" height="104" fill="#1f6fd1"/><path d="M163 330 H171 M163 384 H171" stroke="#ffd23f" stroke-width="3"/><path d="M163 420 V440 Q163 452 152 452 Q145 452 145 446 L137 446 Q137 462 153 462 Q171 462 171 440 V420 Z" fill="#1f6fd1" stroke="#16509a" stroke-width="1.5"/><path d="M140 452 Q146 458 154 458" stroke="#ffd23f" stroke-width="2" fill="none"/></g>', behind: false },
  { id: "bird_weka", slot: "bird", name: "Weka", price: 120, box: GROUND_BOX, art: '<g transform="translate(318 221) scale(.78) translate(-318 -221)"><ellipse cx="318" cy="221" rx="14" ry="3" fill="rgba(0,0,0,.18)"/><path d="M314 206 L312 221 M323 206 L325 221 M307 221 h8 M322 221 h8" stroke="#8a5a3a" stroke-width="2.6" stroke-linecap="round"/><path d="M304 196 Q294 186 298 178 Q306 184 310 192 Z" fill="#5e3f22"/><ellipse cx="316" cy="198" rx="15" ry="11" fill="#7a5532"/><path d="M306 194 q4 -3 8 0 M314 200 q4 -3 8 0 M308 204 q4 -3 8 0" stroke="#5e3f22" stroke-width="1.6" fill="none"/><circle cx="329" cy="186" r="7.5" fill="#7a5532"/><path d="M335 185 L345 188 L335 190 Z" fill="#8a7a6a"/><circle cx="331" cy="184" r="1.8" fill="#c8253a"/></g>' }
);

/* ---------- vehicles ---------- */
ST_ITEMS.push(
  { id: "rrcar", slot: "vehicle", role: "para", name: "Rapid response car", price: 600 },
  { id: "pbike", slot: "vehicle", role: "para", name: "Paramedic bike", price: 300 },
  { id: "fourwd", slot: "vehicle", role: "para", name: "4WD ambulance", price: 700 },
  { id: "quad", slot: "vehicle", role: "para", name: "Beach quad bike", price: 500 },
  { id: "retro", slot: "vehicle", role: "para", name: "1970s ambulance", price: 800 },
  { id: "rescueboat", slot: "vehicle", role: "para", name: "Rescue boat", price: 900 },
  { id: "jetboat", slot: "vehicle", role: "para", name: "Jet boat", price: 1000 },
  { id: "hovercraft", slot: "vehicle", role: "para", name: "Hovercraft", price: 1400 },
  { id: "camo", slot: "livery", role: "para", name: "Camo", price: 200 },
  { id: "chequered", slot: "livery", role: "para", name: "Chequered flag", price: 250 },
  { id: "pastel", slot: "livery", role: "para", name: "Pastel stripes", price: 200 },
  { id: "glowdark", slot: "livery", role: "para", name: "Glow in the dark", price: 350 },
  { id: "matarikipaint", slot: "livery", role: "para", name: "Matariki stars", price: 400 },
  { id: "kayak", slot: "roof", role: "para", name: "Kayak", price: 250 },
  { id: "xmastree", slot: "roof", role: "para", name: "Christmas tree", price: 150 },
  { id: "pohutukawa", slot: "roof", role: "para", name: "Pōhutukawa garland", price: 150 },
  { id: "bikerack", slot: "roof", role: "para", name: "Bike rack", price: 200 },
  { id: "sheep", slot: "roof", role: "para", name: "A sheep", price: 200 },
  { id: "babyonboard", slot: "decal", role: "para", name: "Baby on board", price: 60 },
  { id: "learner", slot: "decal", role: "para", name: "L plate", price: 40 },
  { id: "sponsors", slot: "decal", role: "para", name: "Sponsor stickers", price: 80 },
  { id: "plate", slot: "decal", role: "para", name: "Your own number plate", price: 300 },
  { id: "hornstd", slot: "horn", role: "para", name: "Hi-lo siren", price: 0 },
  { id: "wail", slot: "horn", role: "para", name: "Wail", price: 60 },
  { id: "yelp", slot: "horn", role: "para", name: "Yelp", price: 60 },
  { id: "kazoo", slot: "horn", role: "para", name: "Kazoo", price: 80 },
  { id: "quack", slot: "horn", role: "para", name: "Duck", price: 100 },
  /* where you're parked */
  { id: "harbour", slot: "bg", role: "para", name: "Harbour Bridge at sunset", price: 300 },
  { id: "rangitoto", slot: "bg", role: "para", name: "Rangitoto", price: 250 },
  { id: "northland", slot: "bg", role: "para", name: "Northland beach", price: 250 },
  { id: "queenstown", slot: "bg", role: "para", name: "Queenstown in winter", price: 300 },
  { id: "rugby", slot: "bg", role: "para", name: "Rugby field", price: 200 },
  { id: "campus", slot: "bg", role: "para", name: "Uni campus", price: 200 },
  { id: "taranaki", slot: "bg", role: "para", name: "Mount Taranaki", price: 250 },
  { id: "edbay", slot: "bg", role: "para", name: "Hospital ED bay", price: 200 },
  { id: "volcano", slot: "bg", role: "para", name: "Volcano", price: 500 },
  { id: "moon", slot: "bg", role: "para", name: "The Moon", price: 600 },
  /* weather and time of day */
  { id: "rain", slot: "sky", name: "Rain", price: 100 },
  { id: "rainbowsky", slot: "sky", name: "Rainbow after rain", price: 150 },
  { id: "snowfall", slot: "sky", name: "Snowfall", price: 120 },
  { id: "night", slot: "sky", name: "Night time", price: 120 },
  { id: "sunrise", slot: "sky", name: "Sunrise", price: 120 },
  /* the station */
  { id: "door_red", slot: "sdoor", name: "Red roller door", price: 100 },
  { id: "door_rainbow", slot: "sdoor", name: "Rainbow roller door", price: 200 },
  { id: "door_glass", slot: "sdoor", name: "Glass doors", price: 150 },
  { id: "sign", slot: "ssign", name: "Sign with your name", price: 400 },
  { id: "whiteboard", slot: "sboard", name: "Streak whiteboard", price: 80 },
  { id: "cabinet", slot: "scab", name: "Trophy cabinet", price: 200 },
  { id: "coffeemachine", slot: "scoffee", name: "Coffee machine", price: 120 },
  { id: "couch", slot: "slounge", name: "Couch", price: 150 },
  { id: "pooltable", slot: "slounge", name: "Pool table", price: 250 },
  { id: "title_senior", slot: "title", name: "Senior Student", price: 150, col: "#2557d6" },
  { id: "title_calm", slot: "title", name: "Calm in Chaos", price: 200, col: "#1f7a4d" },
  { id: "title_vitals", slot: "title", name: "Vital Signs Wizard", price: 200, col: "#8a4bd0" },
  { id: "title_night", slot: "title", name: "Night Shift Legend", price: 250, col: "#1c2a5c" },
  { id: "title_golden", slot: "title", name: "Golden Hour Hero", price: 300, col: "#b8860b" },
  { id: "freeze", slot: "freeze", name: "Streak freeze", price: 200, consumable: true }
);

/* which vehicle slots each ride uses */
const VEH_SLOTS = { camel: [], tram: [], roadamb: ["lights", "decal", "roof", "wheels"], heli: [], plane: ["wheels"], rrcar: ["lights", "wheels"], pbike: ["lights", "wheels"],
  fourwd: ["lights", "wheels"], quad: ["wheels"], retro: ["wheels"], rescueboat: [], jetboat: [], hovercraft: [] };

/* paint for the new liveries (same 160..400 x 80..210 area as the others) */
function stLiveryMore(id) {
  const band = (y, h, col) => '<rect x="160" y="' + y + '" width="240" height="' + h + '" fill="' + col + '"/>';
  if (id === "camo") {
    let s = band(80, 130, "#6b7a45");
    [[180, 100, 22, 12, "#4a5a2e"], [230, 130, 30, 14, "#8a8a5a"], [290, 96, 26, 12, "#3a3324"], [340, 140, 28, 16, "#4a5a2e"], [200, 170, 34, 14, "#3a3324"], [270, 176, 30, 12, "#8a8a5a"], [370, 104, 20, 12, "#8a8a5a"], [320, 190, 26, 10, "#4a5a2e"], [250, 110, 16, 10, "#3a3324"]].forEach(([x, y, rx, ry, c], i) => { s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '" transform="rotate(' + (i * 23 % 50 - 25) + ' ' + x + ' ' + y + ')"/>'; });
    return s;
  }
  if (id === "chequered") {
    let s = band(80, 130, "#fff");
    for (let y = 80; y < 210; y += 13) for (let x = 160; x < 400; x += 13) if (((x - 160) / 13 + (y - 80) / 13) % 2 === 0) s += '<rect x="' + x + '" y="' + y + '" width="13" height="13" fill="#17171c"/>';
    return s;
  }
  if (id === "pastel") { let s = ""; ["#ffc8dd", "#cdeac0", "#d8c8f5", "#fff3b0", "#bde0fe"].forEach((c, i) => { s += '<rect x="' + (160 + i * 48) + '" y="80" width="48" height="130" fill="' + c + '"/>'; }); return s; }
  if (id === "glowdark") return band(80, 130, "#12202a") + '<path d="M160 150 Q220 120 280 150 T400 150" stroke="#7dff3a" stroke-width="6" fill="none" opacity=".9"/><path d="M160 170 Q220 140 280 170 T400 170" stroke="#3dffd0" stroke-width="3" fill="none" opacity=".8"/><path d="M160 150 Q220 120 280 150 T400 150" stroke="#7dff3a" stroke-width="14" fill="none" opacity=".2"/>';
  if (id === "matarikipaint") {
    let s = '<rect x="160" y="80" width="240" height="130" fill="url(#stNight)"/>';
    [[250, 112, 6], [262, 104, 5], [274, 112, 6], [256, 124, 4.5], [268, 124, 5], [282, 122, 4], [246, 128, 3.5], [262, 134, 4], [276, 134, 3.5]].forEach(([x, y, r]) => { s += stStar(x, y, r, "#fff6a8"); });
    [[190, 100], [210, 170], [330, 104], [360, 180], [300, 190], [380, 120], [180, 150], [230, 196]].forEach(([x, y], i) => { s += '<circle cx="' + x + '" cy="' + y + '" r="' + (i % 3 ? 1.3 : 2) + '" fill="#fff"/>'; });
    return s;
  }
  return null;
}
const LIVERY_TEXT_MORE = { camo: "#f2f0d8", chequered: "#e03a2f", pastel: "#6b3fb8", glowdark: "#7dff3a", matarikipaint: "#ffffff" };

/* ---------- drawing helpers for the new rides ---------- */
function vRim(eq) { return { chrome: "url(#stChrome)", goldwheels: "url(#stGold)", rainbowwheels: "url(#stRainbowR)" }[eq.wheels] || "#9aa0a8"; }
function vWheel(cx, cy, r, eq, opt) {
  opt = opt || {};
  let s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#1c1e22"' + (opt.knobbly ? ' stroke="#3a3d43" stroke-width="4" stroke-dasharray="5 4"' : "") + '/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.8).toFixed(1) + '" fill="#26282d"/>';
  if (opt.whitewall) s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.66).toFixed(1) + '" fill="none" stroke="#f4f4f0" stroke-width="' + (r * 0.2).toFixed(1) + '"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.45).toFixed(1) + '" fill="' + vRim(eq) + '" stroke="#5b6068" stroke-width="1.5"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.14).toFixed(1) + '" fill="#3a3d43"/>';
  return s;
}
function vLights(eq, x, y, w) {
  const h = 6, lb = eq.lights || "stdlights", half = (w - 4) / 2;
  let s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h + 2) + '" rx="2" fill="#2b2b33"/>';
  if (lb === "rainbowlights") RAINBOW6.forEach((c, i) => { s += '<rect class="st-lb ' + (i % 2 ? "b" : "a") + '" x="' + (x + 1 + i * (w - 2) / 6).toFixed(1) + '" y="' + (y + 1) + '" width="' + ((w - 2) / 6 - 0.4).toFixed(1) + '" height="' + h + '" rx="1.5" fill="' + c + '"/>'; });
  else {
    const c = lb === "goldlights" ? ["#ffd23f", "#f6a800"] : ["#ff2a2a", "#2a6bff"];
    s += '<rect class="st-lb a" x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + half + '" height="' + h + '" rx="2" fill="' + c[0] + '"/><rect class="st-lb b" x="' + (x + 3 + half) + '" y="' + (y + 1) + '" width="' + half + '" height="' + h + '" rx="2" fill="' + c[1] + '"/>';
  }
  return s;
}
function vPaint(clipId, path, eq) {
  const liv = eq.livery || "classic";
  return '<g clip-path="url(#' + clipId + ')">' + stLivery(liv) + '</g><path d="' + path + '" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2"/>';
}
function vTextCol(eq) { const c = stLiveryText(eq.livery || "classic"); return ["#ffffff", "#f6d31c", "#7dff3a", "#f2f0d8"].indexOf(c) >= 0 ? "#c8102e" : c; }
function vPill(len, x, y, size) { const w = len * size * 0.7 + 10; return '<rect x="' + (x - w / 2).toFixed(1) + '" y="' + (y - size * 0.92).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (size * 1.22).toFixed(1) + '" rx="3" fill="rgba(255,255,255,.82)"/>'; }
function vText(t, x, y, size, eq) { return vPill(t.length, x, y, size) + stAirText(t, x, y, size, vTextCol(eq)); }
function vFlag(eq, x, y) {
  if (!eq.flag) return "";
  return '<path d="M' + x + ' ' + y + ' V' + (y - 62) + '" stroke="#7a7f88" stroke-width="2.2"/><circle cx="' + x + '" cy="' + (y - 63) + '" r="2.2" fill="#d9a514"/><g transform="translate(' + (x + 1) + ' ' + (y - 61) + ') scale(.6)"><g class="st-flag">' + stFlagArt(eq.flag) + '</g></g>';
}
const GLASS = "#26364a";

const V_RRCAR = "M174 150 Q174 108 196 106 L338 104 Q352 104 358 114 L376 140 Q394 144 394 160 L394 194 Q394 200 388 200 L180 200 Q174 200 174 194 Z";
const V_PBIKE = "M190 140 H246 Q252 140 252 146 V186 Q252 192 246 192 H190 Q184 192 184 186 V146 Q184 140 190 140 Z M262 152 Q268 132 298 130 L320 132 L336 110 L352 112 Q362 138 352 168 L330 176 L270 176 Q258 170 262 152 Z";
const V_4WD = "M172 104 Q172 96 182 96 L328 96 Q338 96 344 104 L366 136 Q394 140 394 156 L394 190 L172 190 Z";
const V_QUAD = "M190 172 Q192 150 222 150 L246 150 L256 140 L310 140 L318 150 L340 150 Q370 150 372 172 L364 178 L198 178 Z";
const V_RETRO = "M168 154 Q168 142 180 140 L208 138 L226 108 Q230 102 240 102 L328 102 Q338 102 344 110 L360 138 Q392 142 394 156 L394 188 L168 188 Z";
const V_JET = "M168 140 L394 140 Q392 164 372 182 L200 184 Q176 178 168 140 Z";
const V_IRB = "M186 146 L362 146 Q394 148 394 164 Q392 180 362 182 L186 182 Q170 182 170 164 Q170 146 186 146 Z";
const V_HOVER = "M184 178 L194 140 Q198 126 214 126 L322 124 Q350 124 364 146 L378 178 Z";
const V_CLIPS = { stVrr: V_RRCAR, stVpb: V_PBIKE, stV4: V_4WD, stVq: V_QUAD, stVre: V_RETRO, stVjb: V_JET, stVib: V_IRB, stVhv: V_HOVER };

function trailer(eq) {
  return '<path d="M178 196 H384 L400 206" stroke="#5b6068" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M230 186 V196 M320 186 V196" stroke="#5b6068" stroke-width="4"/>' + vWheel(274, 206, 16, eq) + '<path d="M396 206 V214" stroke="#5b6068" stroke-width="3"/><circle cx="396" cy="217" r="5" fill="#1c1e22"/>';
}
const ST_VEH = {
  rrcar: eq => {
    let s = stGlow(eq, 282, 112) + vPaint("stVrr", V_RRCAR, eq);
    s += '<path d="M186 114 H234 V140 H182 Q182 122 186 114 Z M240 112 H296 V140 H240 Z M302 112 H338 Q346 112 350 118 L364 140 H302 Z" fill="' + GLASS + '"/><path d="M298 108 V196 M238 108 V196" stroke="rgba(0,0,0,.22)" stroke-width="2"/>';
    s += vText("PARAMEDIC", 276, 174, 15, eq) + '<rect x="384" y="150" width="9" height="8" rx="2" fill="#fff4b0"/><rect x="174" y="148" width="5" height="14" rx="2" fill="#e03a2f"/>';
    s += vLights(eq, 252, 96, 48) + vWheel(214, 202, 20, eq) + vWheel(352, 202, 20, eq) + vFlag(eq, 182, 106);
    return s;
  },
  pbike: eq => {
    let s = stGlow(eq, 282, 92);
    s += '<path d="M214 202 L262 156 L320 150 L346 202 M336 110 L346 202" stroke="#3a3d43" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="218" y="184" width="70" height="7" rx="3" fill="url(#stChrome)"/>';
    s += vWheel(214, 200, 23, eq) + vWheel(346, 200, 23, eq);
    s += vPaint("stVpb", V_PBIKE, eq);
    s += '<path d="M236 148 Q262 134 304 138 L304 147 L236 153 Z" fill="#1d1d24"/><path d="M336 110 L346 84 L358 86 L352 112 Z" fill="#9fd3f5" opacity=".75" stroke="#5b6068" stroke-width="1.5"/><path d="M330 104 L320 98" stroke="#2b2b33" stroke-width="4" stroke-linecap="round"/><circle cx="356" cy="140" r="5" fill="#fff4b0"/>';
    s += vText("PARAMEDIC", 218, 170, 8, eq) + vLights(eq, 194, 132, 48) + vFlag(eq, 190, 140);
    return s;
  },
  fourwd: eq => {
    let s = stGlow(eq, 282, 116) + '<circle cx="170" cy="150" r="21" fill="#1c1e22"/><circle cx="170" cy="150" r="10" fill="' + vRim(eq) + '"/>';
    s += vPaint("stV4", V_4WD, eq);
    s += '<path d="M180 104 H226 V132 H180 Z M234 104 H292 V132 H234 Z M298 104 H326 Q334 104 338 110 L356 134 H298 Z" fill="' + GLASS + '"/><path d="M294 100 V188 M230 100 V188" stroke="rgba(0,0,0,.22)" stroke-width="2"/>';
    s += '<rect x="182" y="88" width="140" height="5" rx="2" fill="#444"/><path d="M196 93 V96 M308 93 V96" stroke="#444" stroke-width="4"/><path d="M362 136 V98 Q362 92 368 92 H374" stroke="#2b2b33" stroke-width="6" fill="none"/>';
    s += '<rect x="172" y="188" width="222" height="7" fill="#2b2b33"/><path d="M394 158 H400 V192 H394" stroke="#3a3d43" stroke-width="4" fill="none"/><rect x="386" y="146" width="8" height="9" rx="2" fill="#fff4b0"/>';
    s += vText("AMBULANCE", 262, 164, 16, eq) + vLights(eq, 300, 80, 40) + vWheel(214, 200, 24, eq, { knobbly: true }) + vWheel(346, 200, 24, eq, { knobbly: true }) + vFlag(eq, 186, 88);
    return s;
  },
  quad: eq => {
    let s = stGlow(eq, 278, 92);
    s += vWheel(222, 200, 23, eq, { knobbly: true }) + vWheel(334, 200, 23, eq, { knobbly: true });
    s += vPaint("stVq", V_QUAD, eq);
    s += '<path d="M252 140 Q280 128 308 138 L306 144 L254 144 Z" fill="#1d1d24"/><path d="M322 140 L330 114 M318 114 H346" stroke="#2b2b33" stroke-width="4" stroke-linecap="round"/>';
    s += '<rect x="196" y="126" width="42" height="24" rx="3" fill="#fff" stroke="#c9c9d3" stroke-width="2"/><path d="M217 130 v16 M209 138 h16" stroke="#e03a2f" stroke-width="4"/><rect x="340" y="144" width="34" height="5" rx="2" fill="#444"/><circle cx="372" cy="160" r="4.5" fill="#fff4b0"/>';
    s += vText("MEDIC", 282, 170, 11, eq) + vFlag(eq, 200, 126);
    return s;
  },
  retro: eq => {
    let s = stGlow(eq, 280, 116) + vPaint("stVre", V_RETRO, eq);
    s += '<path d="M232 110 H276 V136 H214 Z M282 110 H326 Q334 110 338 116 L352 136 H282 Z M180 146 H206 V164 H180 Z" fill="' + GLASS + '"/><path d="M280 106 V186 M210 140 V186" stroke="rgba(0,0,0,.22)" stroke-width="2"/>';
    s += '<path d="M270 102 V95 Q270 88 280 88 Q290 88 290 95 V102 Z" fill="#ff2a2a" class="st-lb a"/><rect x="266" y="101" width="28" height="3" rx="1" fill="#b9c2cc"/>';
    s += vPill(8.6, 282, 162, 17) + '<text x="282" y="162" text-anchor="middle" font-family="Georgia, Times New Roman, serif" font-style="italic" font-weight="700" font-size="17" fill="' + vTextCol(eq) + '">Ambulance</text>';
    s += '<rect x="160" y="180" width="14" height="8" rx="3" fill="url(#stChrome)"/><rect x="388" y="180" width="12" height="8" rx="3" fill="url(#stChrome)"/><circle cx="388" cy="152" r="5" fill="#fff4b0" stroke="#b9c2cc" stroke-width="2"/>';
    s += vWheel(212, 198, 19, eq, { whitewall: true }) + vWheel(352, 198, 19, eq, { whitewall: true }) + vFlag(eq, 184, 140);
    return s;
  },
  rescueboat: eq => {
    let s = stGlow(eq, 282, 116) + trailer(eq);
    s += '<path d="M160 128 H182 V150 H176 L174 194 H168 L166 150 H160 Z" fill="#2b2b33"/>';
    s += vPaint("stVib", V_IRB, eq) + '<path d="M190 156 H360" stroke="#1d1d24" stroke-width="2" stroke-dasharray="10 6"/>';
    s += '<rect x="262" y="118" width="26" height="28" rx="3" fill="#2b2b33"/><path d="M266 118 L272 104 H284 L288 118 Z" fill="#9fd3f5" opacity=".75"/><rect x="232" y="132" width="22" height="14" rx="3" fill="#1d1d24"/>';
    s += vText("RESCUE", 296, 176, 12, eq) + vFlag(eq, 188, 146);
    return s;
  },
  jetboat: eq => {
    let s = stGlow(eq, 282, 116) + trailer(eq);
    s += vPaint("stVjb", V_JET, eq);
    s += '<path d="M168 140 H394" stroke="#b9c2cc" stroke-width="4"/><rect x="246" y="124" width="18" height="16" rx="3" fill="#1d1d24"/><rect x="272" y="124" width="18" height="16" rx="3" fill="#1d1d24"/><path d="M302 140 L318 114 L336 114 L332 140 Z" fill="#9fd3f5" opacity=".75" stroke="#5b6068" stroke-width="2"/>';
    s += vText("RESCUE", 268, 168, 15, eq) + vFlag(eq, 184, 140);
    return s;
  },
  hovercraft: eq => {
    let s = stGlow(eq, 284, 118);
    s += '<path d="M166 196 Q166 178 184 178 L382 178 Q400 178 400 196 Q400 220 382 222 L184 222 Q166 220 166 196 Z" fill="#2b2b33"/><path d="M176 210 H390" stroke="#3d4048" stroke-width="3"/>';
    s += vPaint("stVhv", V_HOVER, eq);
    s += '<path d="M326 130 Q346 132 356 148 L360 156 H326 Z M226 134 H252 V152 H226 Z M262 134 H288 V152 H262 Z M296 134 H318 V152 H296 Z" fill="' + GLASS + '"/>';
    s += vText("RESCUE", 278, 172, 14, eq);
    s += '<path d="M204 150 V180" stroke="#5b6068" stroke-width="5"/><circle cx="204" cy="118" r="31" fill="#e6e9ee" stroke="#5b6068" stroke-width="5"/><g class="st-prop"><ellipse cx="204" cy="118" rx="4" ry="26" fill="rgba(70,75,85,.75)"/></g><circle cx="204" cy="118" r="5" fill="#3a3d43"/>';
    s += vFlag(eq, 360, 126);
    return s;
  }
};

/* road ambulance extras: roof items, stickers and the number plate */
function plateText() { return ((wallet && wallet.plate) || "MEDIC1"); }
function stAmbMore(eq, where) {
  let s = "";
  if (where === "behind") {
    if (eq.roof === "kayak") s += '<path d="M190 90 V82 M320 90 V82" stroke="#555" stroke-width="4"/><rect x="180" y="78" width="150" height="5" rx="2" fill="#444"/><path d="M170 72 Q256 54 342 72 Q256 84 170 72 Z" fill="#ffd23f" stroke="#d9a514" stroke-width="2"/><ellipse cx="256" cy="68" rx="20" ry="4.5" fill="#2b2b33"/><path d="M212 58 L300 80" stroke="#7a7f88" stroke-width="3"/><path d="M206 55 l10 6 M298 78 l10 6" stroke="#2f7fd8" stroke-width="6" stroke-linecap="round"/>';
    if (eq.roof === "bikerack") s += '<path d="M190 90 V80 M320 90 V80" stroke="#555" stroke-width="4"/><rect x="180" y="76" width="150" height="5" rx="2" fill="#444"/><g fill="none" stroke="#2b2b33" stroke-width="3"><circle cx="222" cy="56" r="17"/><circle cx="290" cy="56" r="17"/></g><path d="M222 56 L244 34 L276 34 L290 56 L254 56 Z M244 34 L254 56 M276 34 L272 26 M240 28 H252" stroke="#e03a2f" stroke-width="4" fill="none" stroke-linejoin="round"/>';
    return s;
  }
  if (eq.decal === "babyonboard") s += '<g transform="translate(193 111) rotate(45)"><rect x="-9" y="-9" width="18" height="18" fill="#ffd23f" stroke="#222" stroke-width="1.5"/></g><text x="193" y="110" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="4.4" fill="#222">BABY</text><text x="193" y="115" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="3.6" fill="#222">ON BOARD</text>';
  if (eq.decal === "learner") s += '<rect x="180" y="150" width="24" height="24" rx="2" fill="#ffd23f" stroke="#222" stroke-width="1.5"/><path d="M188 155 V168 H198" stroke="#e03a2f" stroke-width="4" fill="none"/>';
  if (eq.decal === "sponsors") s += '<g font-family="Arial, sans-serif" font-weight="900" text-anchor="middle"><rect x="236" y="180" width="30" height="12" rx="6" fill="#e03a2f"/><text x="251" y="189" font-size="7.5" fill="#fff">ZOOM</text><rect x="270" y="180" width="34" height="12" rx="2" fill="#17171c"/><text x="287" y="189" font-size="7" fill="#ffd23f">SPARKY</text><rect x="308" y="180" width="30" height="12" rx="6" fill="#2f7fd8"/><text x="323" y="189" font-size="7" fill="#fff">KAI CO</text></g>';
  if (eq.decal === "plate") s += '<rect x="352" y="172" width="34" height="13" rx="2" fill="#fff" stroke="#222" stroke-width="1.3"/><text x="369" y="182" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="8.4" letter-spacing=".4" fill="#111">' + esc(plateText()) + '</text>';
  if (eq.decal === "grillewreath") s += wreath(WREATH_AT[0], WREATH_AT[1], 13);
  if (eq.decal === "hieroglyphs") s += '<rect x="240" y="166" width="44" height="22" rx="11" fill="#f4e2b4" stroke="#9a6f0a" stroke-width="2"/><path d="M242 190 H282" stroke="#9a6f0a" stroke-width="2.4"/><g transform="translate(247 169) scale(0.95)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#3a2a1c" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#3a2a1c" stroke-width="1.7"/></g><g transform="translate(258 172) scale(0.6)"><path d="M0 6 Q10 -1 20 6 Q10 10 0 6 Z" fill="none" stroke="#22409a" stroke-width="1.6"/><circle cx="10" cy="5.6" r="2.4" fill="#22409a"/><path d="M1 2.4 Q10 -3.6 19 2" stroke="#22409a" stroke-width="1.6" fill="none"/><path d="M8.6 9 L6.6 15 M12 9 Q16.5 13.5 13.4 15.6 Q11.4 16.6 11.4 14.6" stroke="#22409a" stroke-width="1.4" fill="none"/></g><g transform="translate(270 170) scale(0.85)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#c0452a"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#c0452a" stroke-width="1.1"/></g><rect x="300" y="166" width="44" height="22" rx="11" fill="#f4e2b4" stroke="#9a6f0a" stroke-width="2"/><path d="M302 190 H342" stroke="#9a6f0a" stroke-width="2.4"/><g transform="translate(306 172) scale(1)"><circle cx="5" cy="5" r="4.4" fill="none" stroke="#c0452a" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="#c0452a"/></g><g transform="translate(319 169) scale(0.9)"><path d="M3 16 V5 Q3 0 7 1 Q4.6 3 5.4 6 V16 Z" fill="#3a2a1c"/></g><g transform="translate(326 174) scale(0.7)"><path d="M0 5 l2 -3 2 3 2 -3 2 3 2 -3 2 3 2 -3 2 3" stroke="#22409a" stroke-width="1.4" fill="none" stroke-linejoin="round"/></g>';
  if (eq.decal === "azulejos") s += '<defs><pattern id="stAzulA" width="10" height="10" patternUnits="userSpaceOnUse"><g transform="scale(0.555556)"><rect width="18" height="18" fill="#f7f9fc"/><path d="M0 0 H18 V18" fill="none" stroke="#2b59a8" stroke-width="1"/><circle cx="9" cy="9" r="3" fill="#2b59a8"/><path d="M9 1.5 L11 6 L9 4.6 L7 6 Z M9 16.5 L11 12 L9 13.4 L7 12 Z M1.5 9 L6 7 L4.6 9 L6 11 Z M16.5 9 L12 7 L13.4 9 L12 11 Z" fill="#2b59a8"/><path d="M0 0 L3 3 M18 0 L15 3 M0 18 L3 15 M18 18 L15 15" stroke="#2b59a8" stroke-width="1.2"/></g></pattern></defs><rect x="244" y="174" width="40" height="20" fill="url(#stAzulA)" stroke="#2b59a8" stroke-width="1.5"/><rect x="300" y="174" width="40" height="20" fill="url(#stAzulA)" stroke="#2b59a8" stroke-width="1.5"/>';
  if (eq.roof === "xmastree") s += '<path d="M262 90 V82" stroke="#6b4423" stroke-width="6"/><path d="M262 30 L236 62 H248 L230 84 H294 L276 62 H288 Z" fill="#2e9b55"/>' + stStar(262, 30, 8, "#f6c90e") + '<circle cx="250" cy="66" r="3" fill="#e03a2f"/><circle cx="270" cy="58" r="3" fill="#38c6f4"/><circle cx="276" cy="76" r="3" fill="#f6c90e"/><circle cx="246" cy="80" r="3" fill="#ff5fa2"/><path d="M174 90 Q262 98 346 90" stroke="#c8253a" stroke-width="2" fill="none"/>';
  if (eq.roof === "pohutukawa") {
    s += '<path d="M174 92 Q216 106 258 94 Q300 106 344 92" stroke="#2e5d2e" stroke-width="5" fill="none"/>';
    [[180, 96], [196, 101], [214, 104], [232, 101], [250, 96], [266, 97], [284, 102], [302, 104], [320, 100], [338, 94]].forEach(([x, y], i) => {
      s += '<ellipse cx="' + x + '" cy="' + (y + 3) + '" rx="6" ry="3" fill="#3f7a3f" transform="rotate(' + (i % 2 ? 30 : -30) + ' ' + x + ' ' + (y + 3) + ')"/><circle cx="' + x + '" cy="' + y + '" r="4.6" fill="#d81e2b"/><circle cx="' + x + '" cy="' + y + '" r="2" fill="#ff6b6b"/>';
    });
  }
  if (eq.roof === "sheep") s += '<g transform="translate(260 64)"><path d="M-14 12 V26 M-6 14 V26 M8 14 V26 M16 12 V26" stroke="#2b2b33" stroke-width="3.6" stroke-linecap="round"/><g fill="#fbfbf6"><circle cx="-14" cy="2" r="10"/><circle cx="0" cy="-3" r="12"/><circle cx="14" cy="2" r="10"/><circle cx="-6" cy="10" r="10"/><circle cx="8" cy="10" r="10"/></g><ellipse cx="26" cy="0" rx="8" ry="10" fill="#2b2b33"/><ellipse cx="22" cy="-8" rx="5" ry="2.4" fill="#2b2b33" transform="rotate(-30 22 -8)"/><circle cx="28" cy="-2" r="1.6" fill="#fff"/></g>';
  return s;
}

/* tuatara buddy */
function stBuddyMore(id) {
  const ro = stBuddyRo(id); if (ro) return ro;
  const pt = stBuddyPt(id); if (pt) return pt;
  const eg = stBuddyEg(id); if (eg) return eg;
  if (id === "ballsey") return BALLSEY;
  if (id === "reindeer") return reindeer();
  if (id === "petwalrus") return '<g transform="translate(118 184)"><path d="M58 34 Q70 30 72 22 Q66 26 60 26 Z" fill="#8a5a3c"/><path d="M10 38 Q4 14 24 6 Q46 -2 60 14 Q70 26 64 38 Z" fill="#a8714c"/><path d="M14 36 Q12 22 24 16" stroke="#93613f" stroke-width="2" fill="none"/><path d="M18 38 Q12 30 4 36 Q10 40 18 40 Z" fill="#8a5a3c"/><path d="M46 38 Q52 30 58 36 Q54 40 46 40 Z" fill="#8a5a3c"/><circle cx="22" cy="6" r="13" fill="#b27a53"/><circle cx="17" cy="1" r="2" fill="#1f1a17"/><circle cx="27" cy="1" r="2" fill="#1f1a17"/><circle cx="17.6" cy="0.4" r="0.7" fill="#fff"/><circle cx="27.6" cy="0.4" r="0.7" fill="#fff"/><ellipse cx="18" cy="10" rx="6" ry="5" fill="#d9a77e"/><ellipse cx="26" cy="10" rx="6" ry="5" fill="#d9a77e"/><ellipse cx="22" cy="6" rx="2.6" ry="1.8" fill="#3a2a22"/><path d="M18 13 Q17 22 19 28 Q21 22 20.5 13 Z M26 13 Q27 22 25 28 Q23 22 23.5 13 Z" fill="#fbf7ec" stroke="#d9d2c0" stroke-width=".8"/><path d="M13 9 L5 7 M13 11 L5 12 M31 9 L39 7 M31 11 L39 12" stroke="#5a3f2e" stroke-width="1" stroke-linecap="round"/></g>';
  if (id !== "tuatara") return "";
  return '<g transform="translate(124 196)"><path d="M6 22 Q-8 26 -2 14" stroke="#5f6e4a" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="18" rx="24" ry="9" fill="#6f7d55"/><path d="M12 10 L16 4 L20 10 L24 3 L28 10 L32 3 L36 10 L40 4 L44 10" fill="#d8c27a"/><path d="M14 24 L10 30 M26 26 L24 32 M38 26 L40 32 M48 22 L52 28" stroke="#5f6e4a" stroke-width="4" stroke-linecap="round"/><ellipse cx="58" cy="14" rx="11" ry="7" fill="#6f7d55"/><circle cx="62" cy="11" r="2.4" fill="#111"/><path d="M64 17 Q67 17 69 15" stroke="#3e4a30" stroke-width="1.5" fill="none"/><g fill="#8e9a6c"><circle cx="24" cy="18" r="1.6"/><circle cx="34" cy="20" r="1.6"/><circle cx="42" cy="16" r="1.6"/></g></g>';
}

/* ---------- more places to park ---------- */
function stBgMore(id) {
  const ro = stBgRo(id); if (ro) return ro;
  const pt = stBgPt(id); if (pt) return pt;
  const eg = stBgEg(id); if (eg) return eg;
  if (id === "pohutukawabeach") return pohutukawaBeach();
  const ground = (c, line) => '<rect y="222" width="400" height="18" fill="' + c + '"/><path d="M0 223 H400" stroke="' + (line || "rgba(0,0,0,.18)") + '" stroke-width="2"/>';
  if (id === "harbour") {
    let s = '<rect width="400" height="240" fill="url(#stSunset)"/><circle cx="118" cy="146" r="24" fill="#ffe8a3"/><rect y="150" width="400" height="72" fill="#3a4f8a"/>';
    [[60, 162, 90], [130, 172, 60], [90, 186, 70], [140, 200, 50]].forEach(([x, y, w]) => { s += '<path d="M' + x + ' ' + y + ' h' + w + '" stroke="#ffcf8a" stroke-width="3" opacity=".55" stroke-linecap="round"/>'; });
    // bridge: deck, arch truss over the main span, piers
    s += '<path d="M120 150 V126 M320 150 V126 M40 150 V128 M400 150 V128" stroke="#2a2f45" stroke-width="7"/><path d="M0 128 H400" stroke="#2a2f45" stroke-width="6"/>';
    let tr = "";
    for (let i = 0; i <= 14; i++) {
      const t = i / 14, x = 120 + 200 * t, y = (1 - t) * (1 - t) * 128 + 2 * (1 - t) * t * 40 + t * t * 128;
      tr += "M" + x.toFixed(1) + " " + y.toFixed(1) + " V128 ";
      if (i < 14) { const t2 = (i + 1) / 14, x2 = 120 + 200 * t2; tr += "M" + x.toFixed(1) + " " + y.toFixed(1) + " L" + x2.toFixed(1) + " 128 "; }
    }
    s += '<path d="M120 128 Q220 40 320 128" stroke="#2a2f45" stroke-width="5" fill="none"/><path d="' + tr + '" stroke="#2a2f45" stroke-width="2"/>';
    return s + ground("#3a3f55");
  }
  if (id === "rangitoto") {
    let s = '<rect width="400" height="240" fill="url(#stBeachSky)"/><ellipse cx="300" cy="40" rx="40" ry="11" fill="#fff" opacity=".85"/><ellipse cx="80" cy="30" rx="30" ry="8" fill="#fff" opacity=".8"/>';
    s += '<rect y="140" width="400" height="82" fill="#3b8fc7"/><path d="M14 142 Q110 128 168 104 Q188 96 200 92 Q212 96 232 104 Q290 128 386 142 Z" fill="#3f6b3f"/><path d="M188 98 Q200 84 212 98 Z" fill="#355c35"/><path d="M60 136 Q120 126 170 108" stroke="#4e7d4c" stroke-width="3" fill="none"/>';
    [[40, 166], [150, 176], [100, 196], [30, 206]].forEach(([x, y]) => { s += '<path d="M' + x + ' ' + y + ' q8 -5 16 0 t16 0" stroke="#bfe8ff" stroke-width="2" fill="none"/>'; });
    return s + '<rect y="204" width="400" height="18" fill="#d8c48c"/>' + ground("#9aa1a9");
  }
  if (id === "northland") {
    let s = '<rect width="400" height="240" fill="url(#stBeachSky)"/><rect y="132" width="400" height="56" fill="#1f9fd0"/><path d="M0 140 Q20 136 40 140 T80 140 T120 140 T160 140 T200 140 T240 140 T280 140 T320 140 T360 140 T400 140" stroke="#bfe8ff" stroke-width="2" fill="none"/><path d="M0 186 Q100 176 200 186 T400 184 V240 H0 Z" fill="#f0dca8"/>';
    s += '<path d="M46 232 Q34 186 54 150 Q38 128 18 118 M54 150 Q76 120 100 108 M40 190 Q20 176 8 178" stroke="#5a3d22" stroke-width="12" fill="none" stroke-linecap="round"/>';
    [[10, 92, 42], [62, 70, 46], [114, 90, 36], [22, 132, 28], [98, 124, 26]].forEach(([x, y, r]) => { s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#2f5d2e"/>'; });
    for (let i = 0; i < 40; i++) s += '<circle cx="' + ((i * 37) % 140 - 8) + '" cy="' + (40 + (i * 53) % 112) + '" r="3.2" fill="#d81e2b"/>';
    return s;
  }
  if (id === "queenstown") {
    let s = '<rect width="400" height="240" fill="url(#stSnowSky)"/><path d="M-10 152 L40 92 L70 112 L110 54 L140 96 L170 70 L210 120 L250 58 L290 100 L330 72 L370 110 L410 88 V152 Z" fill="#6f7f9a"/>';
    s += '<path d="M110 54 L124 74 L114 70 L104 80 L96 70 Z M250 58 L266 80 L254 76 L244 86 L236 74 Z M330 72 L344 90 L334 86 L324 94 L318 86 Z M40 92 L52 106 L42 104 L32 110 Z M170 70 L182 86 L170 84 L162 90 Z" fill="#fff"/>';
    s += '<rect y="150" width="400" height="48" fill="#2a6f9e"/><path d="M20 170 h60 M150 182 h80 M280 166 h70" stroke="#9ccbe8" stroke-width="2" opacity=".7"/><path d="M0 196 Q100 188 200 196 T400 194 V240 H0 Z" fill="#f4f8fb"/>';
    [[30, 40], [80, 120], [150, 20], [210, 140], [260, 30], [330, 20], [370, 100], [120, 80], [300, 130], [50, 170]].forEach(([x, y], i) => { s += '<circle class="st-snow" style="animation-delay:-' + (i * 0.6) + 's" cx="' + x + '" cy="' + y + '" r="2.2" fill="#fff"/>'; });
    return s;
  }
  if (id === "rugby") {
    let s = '<rect width="400" height="240" fill="#9fd3f5"/><rect y="34" width="400" height="66" fill="#59606e"/>';
    for (let y = 44; y < 96; y += 9) for (let x = 4; x < 400; x += 8) s += '<circle cx="' + (x + (y % 2) * 4) + '" cy="' + y + '" r="2.6" fill="' + ["#e03a2f", "#ffd23f", "#2f7fd8", "#fff", "#1d1d24", "#2e9b55"][(x * 7 + y * 3) % 6] + '"/>';
    for (let i = 0; i < 10; i++) s += '<rect x="' + (i * 40) + '" y="100" width="20" height="140" fill="' + "#46a94f" + '"/><rect x="' + (i * 40 + 20) + '" y="100" width="20" height="140" fill="#3d9c46"/>';
    s += '<path d="M0 170 H400" stroke="#fff" stroke-width="3"/><path d="M122 222 V8 M152 222 V8 M122 118 H152" stroke="#fff" stroke-width="5"/><rect x="117" y="190" width="10" height="32" rx="2" fill="#e03a2f"/><rect x="147" y="190" width="10" height="32" rx="2" fill="#e03a2f"/>';
    return s;
  }
  if (id === "campus") {
    let s = '<rect width="400" height="240" fill="url(#stBeachSky)"/><rect x="0" y="18" width="112" height="204" fill="#7fb0d8"/>';
    for (let y = 26; y < 220; y += 14) s += '<path d="M0 ' + y + ' H112" stroke="#5d8fbb" stroke-width="1.5"/>';
    for (let x = 14; x < 112; x += 16) s += '<path d="M' + x + ' 18 V222" stroke="#5d8fbb" stroke-width="1.5"/>';
    s += '<rect x="112" y="46" width="288" height="176" fill="#d7d2c8"/><rect x="112" y="40" width="288" height="8" fill="#b8b1a4"/>';
    for (let y = 58; y < 200; y += 22) for (let x = 120; x < 400; x += 20) s += '<rect x="' + x + '" y="' + y + '" width="12" height="14" fill="#5b7088"/>';
    s += '<circle cx="138" cy="166" r="22" fill="#3e8f4e"/><circle cx="154" cy="150" r="18" fill="#4aa35a"/><path d="M144 222 V176" stroke="#6b4423" stroke-width="6"/>';
    return s + ground("#c9c2b4");
  }
  if (id === "taranaki") {
    let s = '<rect width="400" height="240" fill="url(#stBeachSky)"/><path d="M6 206 Q150 150 200 34 Q250 150 394 206 Z" fill="#5e7a9a"/><path d="M168 82 Q186 52 200 34 Q214 52 232 82 L222 76 L212 88 L200 74 L188 90 L178 76 Z" fill="#fff"/>';
    s += '<path d="M0 176 Q100 160 200 178 T400 170 V222 H0 Z" fill="#6aa84f"/><path d="M0 196 Q100 184 200 198 T400 190" stroke="#4e8a3a" stroke-width="3" fill="none"/>';
    s += '<g transform="translate(130 190)"><ellipse rx="11" ry="6" fill="#fff"/><circle cx="-4" cy="-1" r="2.4" fill="#1d1d24"/><circle cx="4" cy="2" r="2.2" fill="#1d1d24"/><ellipse cx="11" cy="-3" rx="4" ry="3.4" fill="#fff"/><path d="M-7 5 v5 M6 5 v5" stroke="#1d1d24" stroke-width="2"/></g>';
    return s + ground("#8a7a5a");
  }
  if (id === "edbay") {
    let s = '<rect width="400" height="240" fill="#e6eef3"/><rect y="150" width="400" height="72" fill="#d6e2ea"/><path d="M0 150 H400" stroke="rgba(0,0,0,.1)" stroke-width="2"/><path d="M104 14 H400" stroke="#9aa1ab" stroke-width="4"/>';
    s += '<path d="M106 16 V200 Q114 196 120 200 V16 M120 16 V200 Q128 196 134 200 V16 M134 16 V200 Q142 196 148 200 V16" fill="#7fb3d5" stroke="#6a9fc3" stroke-width="1.5"/>';
    s += '<rect x="190" y="28" width="90" height="16" rx="2" fill="#e03a2f"/><text x="235" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="10" fill="#fff">RESUS 2</text>';
    s += '<rect x="300" y="24" width="56" height="40" rx="4" fill="#1d1d24"/><path d="M304 46 H316 L320 36 L325 56 L330 44 H352" stroke="#3dff7a" stroke-width="2" fill="none"/><text x="340" y="34" font-family="Arial, sans-serif" font-size="8" font-weight="700" fill="#ffd23f">82</text>';
    s += '<rect x="20" y="40" width="14" height="40" rx="3" fill="#fff" stroke="#c9cfd8" stroke-width="2"/><circle cx="27" cy="54" r="4" fill="#3dae55"/>';
    return s + ground("#b8c4cc");
  }
  if (id === "volcano") {
    let s = '<rect width="400" height="240" fill="url(#stVolcanoSky)"/>';
    [[132, 34, 22], [112, 20, 18], [152, 14, 20], [134, 0, 18], [100, 40, 14], [166, 36, 15]].forEach(([x, y, r]) => { s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#4a3a3a" opacity=".9"/>'; });
    s += '<path d="M-60 222 L110 66 H154 L330 222 Z" fill="#5a3a30"/><path d="M110 66 H154 L148 72 H116 Z" fill="#2a1d1a"/><ellipse cx="132" cy="66" rx="22" ry="5" fill="#ff7a1a"/><ellipse cx="132" cy="65" rx="12" ry="2.6" fill="#ffd23f"/>';
    s += '<path d="M122 70 Q104 100 94 136 Q86 166 72 196 M142 70 Q154 94 162 120" stroke="#ff7a1a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M122 70 Q104 100 94 136" stroke="#ffd23f" stroke-width="2" fill="none"/>';
    [[116, 50, 5], [150, 44, 4], [134, 30, 4], [104, 58, 3]].forEach(([x, y, r]) => { s += '<circle class="st-glow" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ff9a1a"/>'; });
    return s + ground("#2a1f1c", "#ff7a1a");
  }
  if (id === "moon") {
    let s = '<rect width="400" height="240" fill="#05050f"/>';
    for (let i = 0; i < 44; i++) s += '<circle cx="' + ((i * 83) % 400) + '" cy="' + ((i * 41) % 160) + '" r="' + (i % 4 ? 0.9 : 1.6) + '" fill="#fff" opacity="' + (i % 3 ? 0.6 : 1) + '"/>';
    s += '<g transform="translate(56 -8)"><circle cx="80" cy="54" r="22" fill="#2f7fd8"/><path d="M66 42 Q76 36 82 46 Q76 56 66 52 Z M86 60 Q96 54 100 64 Q92 74 84 68 Z" fill="#3fae4f"/><ellipse cx="80" cy="44" rx="16" ry="4" fill="#fff" opacity=".5"/></g>';
    s += '<path d="M0 178 Q100 166 200 176 Q300 186 400 172 V240 H0 Z" fill="#a3a1ab"/>';
    [[40, 200, 16, 4], [150, 214, 22, 5], [260, 196, 14, 3.5], [340, 210, 18, 4], [110, 186, 10, 2.6]].forEach(([x, y, rx, ry]) => { s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#8b8995"/><ellipse cx="' + x + '" cy="' + (y - 1) + '" rx="' + (rx * 0.8) + '" ry="' + (ry * 0.6) + '" fill="#7a7884"/>'; });
    return s + '<path d="M120 50 l4 0" stroke="#fff" stroke-width="0"/>';
  }
  return null;
}

/* ---------- weather and time of day: "under" sits over the background, "over" sits over everything ---------- */
function stSky(id, where) {
  if (!id) return "";
  if (where === "under") {
    if (id === "rain") return '<rect width="400" height="240" fill="#4a5668" opacity=".3"/><g fill="#8a94a3" opacity=".9"><ellipse cx="60" cy="6" rx="60" ry="18"/><ellipse cx="170" cy="0" rx="70" ry="18"/><ellipse cx="300" cy="6" rx="80" ry="20"/></g>';
    if (id === "rainbowsky") { let s = ""; RAINBOW6.forEach((c, i) => { const r = 196 - i * 7; s += '<path d="M' + (150 - r) + ' 230 A' + r + ' ' + r + ' 0 0 1 ' + (150 + r) + ' 230" stroke="' + c + '" stroke-width="7.5" fill="none" opacity=".7"/>'; }); return s; }
    if (id === "night") { let s = '<rect width="400" height="240" fill="#0b1030" opacity=".6"/>'; for (let i = 0; i < 26; i++) s += '<circle cx="' + ((i * 97) % 400) + '" cy="' + ((i * 29) % 90) + '" r="' + (i % 4 ? 0.9 : 1.6) + '" fill="#fff"/>'; return s + '<path d="M352 22 a14 14 0 1 0 12 22 a11 11 0 1 1 -12 -22 Z" fill="#f4f1d8"/>'; }
    if (id === "sunrise") return '<rect width="400" height="240" fill="url(#stSunriseG)" opacity=".6"/><circle cx="40" cy="132" r="34" fill="#ffd27a" opacity=".85"/><circle cx="40" cy="132" r="50" fill="#ffd27a" opacity=".25"/>';
    return "";
  }
  if (id === "rain") { let s = '<g class="st-rain" stroke="#cfe3f5" stroke-width="1.6" stroke-linecap="round" opacity=".8">'; for (let i = 0; i < 46; i++) { const x = (i * 53) % 420, y = (i * 37) % 250 - 10; s += '<path d="M' + x + ' ' + y + ' l-4 12"/>'; } return s + "</g>"; }
  if (id === "snowfall") { let s = ""; for (let i = 0; i < 30; i++) s += '<circle class="st-snow" style="animation-delay:-' + (i * 0.37).toFixed(2) + 's" cx="' + ((i * 61) % 400) + '" cy="' + ((i * 43) % 160) + '" r="' + (i % 3 ? 1.8 : 2.6) + '" fill="#fff"/>'; return s; }
  return "";
}

/* ---------- the station building (shows at the station garage) ---------- */
function stationName() {
  let n = "";
  try { n = typeof cfg.name === "function" ? cfg.name() : (cfg.name || ""); } catch (e) { n = ""; }
  n = String(n || "").trim().split(/\s+/)[0] || "";
  return (n ? n + "'s station" : "Your station").toUpperCase();
}
function streakNow() { try { const v = typeof cfg.streak === "function" ? cfg.streak() : null; return v == null ? null : Math.max(0, Math.round(v)); } catch (e) { return null; } }
const BADGE_COL = { badge_first: "#d98c4a", badge_ten: "#c7ccd2", badge_weak: "#e03a2f", badge_all: "#f6c90e" };
function stStation(eq) {
  let s = "";
  if (eq.ssign) { const t = stationName(), fs = Math.min(12, 150 / (t.length * 0.66)); s += '<rect x="196" y="31" width="168" height="22" rx="4" fill="#1e4d3a" stroke="#d9a514" stroke-width="2"/><path d="M220 31 V26 M340 31 V26" stroke="#7a7f88" stroke-width="2"/><text x="280" y="' + (42 + fs * 0.36).toFixed(1) + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="' + fs.toFixed(1) + '" letter-spacing=".5" fill="#fff">' + esc(t) + '</text>'; }
  if (eq.sboard) {
    const n = streakNow();
    s += '<rect x="104" y="28" width="46" height="42" rx="2" fill="#fff" stroke="#9aa1ab" stroke-width="2.5"/><path d="M106 72 H148" stroke="#9aa1ab" stroke-width="3"/><rect x="118" y="69" width="8" height="3" rx="1" fill="#e03a2f"/>';
    s += n == null ? '<text x="127" y="53" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="9" fill="#2557d6">KIA ORA</text>'
                   : '<text x="127" y="39" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="6.4" fill="#2557d6">STREAK</text><text x="127" y="58" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="' + (n > 99 ? 13 : 17) + '" fill="#e03a2f">' + n + '</text><text x="127" y="66" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="5.4" fill="#2557d6">' + (n === 1 ? "DAY" : "DAYS") + '</text>';
  }
  if (eq.scab) {
    s += '<rect x="104" y="78" width="46" height="56" rx="3" fill="#8a5a32"/><rect x="108" y="82" width="38" height="48" fill="#cfe6f2" opacity=".6"/><path d="M108 106 H146" stroke="#6b4423" stroke-width="2.5"/>';
    s += '<path d="M120 88 H134 Q134 100 127 101 Q120 100 120 88 Z" fill="url(#stGold)"/><path d="M120 90 Q115 90 116 94 Q118 97 121 96 M134 90 Q139 90 138 94 Q136 97 133 96" stroke="#d9a514" stroke-width="1.5" fill="none"/><rect x="124" y="100" width="6" height="4" fill="#d9a514"/>';
    const got = (wallet && wallet.badges) || [];
    ["badge_first", "badge_ten", "badge_weak", "badge_all"].forEach((b, i) => { s += got.indexOf(b) >= 0 ? '<circle cx="' + (113 + i * 9.4).toFixed(1) + '" cy="119" r="3.8" fill="' + BADGE_COL[b] + '" stroke="rgba(0,0,0,.3)" stroke-width="1"/>' : '<circle cx="' + (113 + i * 9.4).toFixed(1) + '" cy="119" r="3.8" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1" stroke-dasharray="1.5 1.5"/>'; });
    s += '<path d="M110 84 L118 128" stroke="#fff" stroke-width="2" opacity=".55"/>';
  }
  if (eq.slounge === "xmaslounge") s += xmasTree();
  if (eq.slounge === "pasteis") s += PT_PASTEIS;
  if (eq.slounge === "sphinx") s += EG_SPHINX;
  if (eq.slounge === "couch") s += '<rect x="-6" y="160" width="118" height="28" rx="10" fill="#7d52c9"/><rect x="-6" y="180" width="118" height="30" rx="8" fill="#6b3fb8"/><path d="M34 182 V206 M72 182 V206" stroke="#5e2fa6" stroke-width="2"/><rect x="-12" y="170" width="18" height="42" rx="7" fill="#5e2fa6"/><rect x="100" y="170" width="18" height="42" rx="7" fill="#5e2fa6"/><path d="M4 212 V222 M98 212 V222" stroke="#3a2a1a" stroke-width="4"/>';
  if (eq.slounge === "pooltable") s += '<path d="M2 170 L102 170 L112 184 L-8 184 Z" fill="#1f7a4d" stroke="#6b4423" stroke-width="4" stroke-linejoin="round"/><rect x="-10" y="184" width="124" height="10" fill="#6b4423"/><path d="M4 194 V222 M100 194 V222" stroke="#5a3518" stroke-width="7"/><g><circle cx="30" cy="178" r="3.4" fill="#fff"/><circle cx="60" cy="176" r="3.4" fill="#e03a2f"/><circle cx="66" cy="180" r="3.4" fill="#ffd23f"/><circle cx="72" cy="176" r="3.4" fill="#2557d6"/><circle cx="66" cy="172" r="3.4" fill="#17171c"/></g>';
  if (eq.scoffee === "bica") s += PT_BICA;
  else if (eq.scoffee === "shai") s += EG_SHAI;
  else if (eq.scoffee) s += '<rect x="100" y="166" width="54" height="6" rx="1" fill="#b5835a"/><path d="M104 172 V222 M150 172 V222" stroke="#8a5a32" stroke-width="4"/><rect x="112" y="136" width="30" height="30" rx="3" fill="#2b2b33"/><rect x="116" y="140" width="22" height="6" rx="1" fill="#e03a2f"/><rect x="122" y="150" width="10" height="5" fill="#5b6068"/><rect x="121" y="157" width="12" height="9" rx="1" fill="#fff"/><path d="M124 132 q-3 -6 1 -10 M131 132 q-3 -6 1 -10" stroke="#c9c9d3" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  return s;
}
function stDoor(id) {
  if (id === "door_azulejo") return PT_DOOR;
  if (id === "door_hiero") return EG_DOOR;
  if (id === "door_wreath") { let s = '<rect x="150" y="26" width="250" height="196" fill="#c9cfd8"/>'; for (let y = 34; y < 222; y += 10) s += '<path d="M154 ' + y + ' H396" stroke="#b7bec9" stroke-width="2"/>'; return s + '<path d="M275 30 V36" stroke="#d81e2b" stroke-width="3"/>' + wreath(275, 54, 18); }
  if (id === "door_red") { let s = '<rect x="150" y="26" width="250" height="196" fill="#c8253a"/>'; for (let y = 34; y < 222; y += 10) s += '<path d="M154 ' + y + ' H396" stroke="#a81e30" stroke-width="2"/>'; return s; }
  if (id === "door_rainbow") { let s = ""; RAINBOW6.forEach((c, i) => { s += '<rect x="150" y="' + (26 + i * 196 / 6).toFixed(1) + '" width="250" height="' + (196 / 6 + 0.5).toFixed(1) + '" fill="' + c + '"/>'; }); for (let y = 34; y < 222; y += 10) s += '<path d="M154 ' + y + ' H396" stroke="rgba(0,0,0,.12)" stroke-width="2"/>'; return s; }
  if (id === "door_glass") return '<rect x="150" y="26" width="250" height="196" fill="#9aa3ad"/><rect x="156" y="32" width="116" height="190" fill="#bfe0f0"/><rect x="278" y="32" width="116" height="190" fill="#bfe0f0"/><path d="M170 40 L200 40 L160 110 Z M292 40 L322 40 L282 110 Z" fill="#fff" opacity=".45"/><path d="M268 120 V150 M282 120 V150" stroke="#5b6068" stroke-width="4" stroke-linecap="round"/>';
  return null;
}

/* ---------- sounds for the horn ---------- */
let kitAudio = null;
function hornPlay(id) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    kitAudio = kitAudio || new AC();
    if (kitAudio.state === "suspended") kitAudio.resume();
    const ac = kitAudio, t0 = ac.currentTime + 0.02;
    const out = ac.createGain(); out.gain.setValueAtTime(0.0001, t0); out.connect(ac.destination);
    const env = (on, off, v) => { out.gain.setValueAtTime(0.0001, on); out.gain.exponentialRampToValueAtTime(v, on + 0.03); out.gain.setValueAtTime(v, Math.max(on + 0.04, off - 0.05)); out.gain.exponentialRampToValueAtTime(0.0001, off); };
    const osc = (type) => { const o = ac.createOscillator(); o.type = type; o.connect(out); return o; };
    id = id || "hornstd";
    if (id === "wail") { const o = osc("sawtooth"); o.frequency.setValueAtTime(600, t0); o.frequency.linearRampToValueAtTime(1250, t0 + 0.8); o.frequency.linearRampToValueAtTime(600, t0 + 1.6); env(t0, t0 + 1.6, 0.06); o.start(t0); o.stop(t0 + 1.7); return; }
    if (id === "yelp") { const o = osc("sawtooth"); for (let i = 0; i < 7; i++) { o.frequency.setValueAtTime(700, t0 + i * 0.2); o.frequency.linearRampToValueAtTime(1400, t0 + i * 0.2 + 0.18); } env(t0, t0 + 1.4, 0.06); o.start(t0); o.stop(t0 + 1.45); return; }
    if (id === "kazoo") {
      const o = osc("sawtooth"), lfo = ac.createOscillator(), depth = ac.createGain(); lfo.frequency.value = 7; depth.gain.value = 9; lfo.connect(depth); depth.connect(o.frequency);
      [[392, 0, 0.2], [392, 0.24, 0.2], [440, 0.48, 0.2], [523, 0.72, 0.55]].forEach(([f, at, d]) => { o.frequency.setValueAtTime(f, t0 + at); env(t0 + at, t0 + at + d, 0.07); });
      o.start(t0); lfo.start(t0); o.stop(t0 + 1.35); lfo.stop(t0 + 1.35); return;
    }
    if (id === "jingle") {
      // Jingle Bells: E E E, E E E, E G C D E
      const N = { C: 523.25, D: 587.33, E: 659.25, G: 783.99 }, beat = 0.19;
      let at = 0;
      [["E", 1], ["E", 1], ["E", 2], ["E", 1], ["E", 1], ["E", 2], ["E", 1], ["G", 1], ["C", 1.5], ["D", 0.5], ["E", 3]].forEach(([n, d]) => {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = N[n]; o.connect(g); g.connect(ac.destination);
        const t = t0 + at * beat, len = d * beat; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + len * 0.95);
        o.start(t); o.stop(t + len);
        // a little sleigh-bell shimmer on each note
        const b = ac.createOscillator(), bg = ac.createGain(); b.type = "square"; b.frequency.value = N[n] * 4; b.connect(bg); bg.connect(ac.destination);
        bg.gain.setValueAtTime(0.0001, t); bg.gain.exponentialRampToValueAtTime(0.025, t + 0.005); bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.09); b.start(t); b.stop(t + 0.1);
        at += d;
      });
      return;
    }
    if (id === "mizmar") {
      const N = [587.33, 622.25, 739.99, 783.99, 880, 783.99, 739.99, 622.25, 587.33], d = [0.16, 0.16, 0.16, 0.16, 0.34, 0.14, 0.14, 0.14, 0.5];
      let at = 0;
      N.forEach((f, k) => {
        const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), dep = ac.createGain();
        o.type = "sawtooth"; o2.type = "square"; o.frequency.value = f; o2.frequency.value = f * 1.003;
        lfo.frequency.value = 6; dep.gain.value = f * 0.012; lfo.connect(dep); dep.connect(o.frequency); dep.connect(o2.frequency);
        o.connect(g); o2.connect(g); g.connect(ac.destination);
        const t = t0 + at, len = d[k]; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.045, t + 0.02); g.gain.setValueAtTime(0.045, t + len * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
        [o, o2, lfo].forEach(x => { x.start(t); x.stop(t + len + 0.02); });
        at += len;
      });
      return;
    }
    if (id === "trambell") {
      [0, 0.3].forEach(at => { [1318.5, 2637, 3955].forEach((f, k) => {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = "sine"; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
        const t = t0 + at, v = [0.22, 0.08, 0.035][k]; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9); o.start(t); o.stop(t + 0.95);
      }); });
      return;
    }
    if (id === "quack") {
      const f = ac.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1100; f.Q.value = 2; out.disconnect(); out.connect(f); f.connect(ac.destination);
      const o = osc("square");
      [0, 0.32].forEach(at => { o.frequency.setValueAtTime(420, t0 + at); o.frequency.exponentialRampToValueAtTime(240, t0 + at + 0.2); env(t0 + at, t0 + at + 0.22, 0.25); });
      o.start(t0); o.stop(t0 + 0.6); return;
    }
    const o = osc("triangle");
    for (let i = 0; i < 4; i++) { o.frequency.setValueAtTime(960, t0 + i * 0.36); o.frequency.setValueAtTime(770, t0 + i * 0.36 + 0.18); }
    env(t0, t0 + 1.44, 0.12); o.start(t0); o.stop(t0 + 1.5);
  } catch (e) {}
}

/* ---------- shop tiles for things that aren't pictures ---------- */
function hornArt(id) {
  if (id === "jingle") return jingleArt();
  if (id === "mizmar") return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g transform="rotate(-35 50 50)"><rect x="44" y="18" width="12" height="56" rx="3" fill="#c48a4a" stroke="#7a4a1c" stroke-width="2.4"/><path d="M44 74 L36 92 H64 L56 74 Z" fill="#d9a514" stroke="#9a6f0a" stroke-width="2.4"/><rect x="47" y="8" width="6" height="12" rx="2" fill="#3a2414"/><circle cx="50" cy="32" r="2.6" fill="#3a2414"/><circle cx="50" cy="42" r="2.6" fill="#3a2414"/><circle cx="50" cy="52" r="2.6" fill="#3a2414"/><circle cx="50" cy="62" r="2.6" fill="#3a2414"/></g><path d="M78 20 q8 4 6 12 M84 12 q12 8 8 22" stroke="#5b2ea6" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
  if (id === "trambell") return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 10 V20" stroke="#a87e10" stroke-width="6" stroke-linecap="round"/><path d="M50 20 Q30 20 30 48 V62 L22 72 H78 L70 62 V48 Q70 20 50 20 Z" fill="#f4c430" stroke="#a87e10" stroke-width="3"/><circle cx="50" cy="80" r="7" fill="#a87e10"/><path d="M14 40 Q8 50 14 60 M86 40 Q92 50 86 60" stroke="#5b2ea6" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';
  const waves = { hornstd: 2, wail: 3, yelp: 3, kazoo: 2, quack: 1 }[id] || 2;
  let s = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M18 40 H32 L52 24 V76 L32 60 H18 Z" fill="#5b2ea6"/>';
  for (let i = 0; i < waves; i++) s += '<path d="M' + (60 + i * 9) + ' ' + (38 - i * 6) + ' Q' + (68 + i * 11) + ' 50 ' + (60 + i * 9) + ' ' + (62 + i * 6) + '" stroke="#5b2ea6" stroke-width="5" fill="none" stroke-linecap="round"/>';
  if (id === "quack") s += '<g transform="translate(78 74) scale(.5)"><ellipse cx="0" cy="10" rx="20" ry="12" fill="#ffd23f"/><circle cx="12" cy="-4" r="10" fill="#ffd23f"/><path d="M20 -4 Q30 -2 20 2 Z" fill="#f39a1e"/><circle cx="14" cy="-6" r="2" fill="#222"/></g>';
  if (id === "kazoo") s += '<rect x="60" y="72" width="30" height="10" rx="5" fill="#e03a2f"/>';
  return s + "</svg>";
}
function titleArt(it) {
  const t = it ? it.name : "No title", fs = Math.min(12, 98 / (t.length * 0.6));
  return '<svg viewBox="0 0 120 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="4" y="20" width="112" height="32" rx="16" fill="' + (it ? it.col : "#9aa0a8") + '"/><text x="60" y="' + (36 + fs * 0.36).toFixed(1) + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="' + fs.toFixed(1) + '" fill="#fff">' + esc(t) + '</text></svg>';
}
function freezeArt() {
  let s = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 14 Q72 40 64 60 Q74 54 74 44 Q86 64 74 80 Q64 92 50 92 Q30 92 24 74 Q20 58 34 44 Q34 56 42 60 Q34 36 50 14 Z" fill="#f39a1e"/>';
  s += '<g stroke="#38c6f4" stroke-width="5" stroke-linecap="round"><path d="M50 40 V84 M31 51 L69 73 M69 51 L31 73"/></g><g stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M50 40 V84 M31 51 L69 73 M69 51 L31 73"/></g>';
  return s + "</svg>";
}

/* ================= Christmas (December 2026) ================= */
const WREATH_AT = [372, 160];
const XMAS_COLS = ["#e03a2f", "#f6c90e", "#2e9b55", "#38c6f4", "#ff5fa2"];
function candyStripe(d, w) { return '<path d="' + d + '" stroke="#d8d4cc" stroke-width="' + (w + 3) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#fbfbf6" stroke-width="' + w + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#d81e2b" stroke-width="' + w + '" fill="none" stroke-dasharray="9 9"/>'; }
function bauble(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/><circle cx="' + (x - r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + (r * 0.3) + '" fill="#fff" opacity=".7"/>'; }
function wreath(cx, cy, r) {
  let s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#1f6b3a" stroke-width="' + (r * 0.55) + '"/>';
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + (r * 0.28).toFixed(1) + '" ry="' + (r * 0.13).toFixed(1) + '" fill="' + (i % 2 ? "#2e9b55" : "#2a8048") + '" transform="rotate(' + (a * 180 / Math.PI + 60).toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>'; }
  [0.4, 1.5, 2.6, 3.7, 4.9, 5.8].forEach(a => { s += '<circle cx="' + (cx + Math.cos(a) * r).toFixed(1) + '" cy="' + (cy + Math.sin(a) * r).toFixed(1) + '" r="' + (r * 0.11).toFixed(1) + '" fill="#d81e2b"/>'; });
  const b = r * 0.32, by = cy + r * 0.9;
  return s + '<path d="M' + cx + ' ' + by + ' L' + (cx - b * 1.6) + ' ' + (by - b) + ' V' + (by + b) + ' Z M' + cx + ' ' + by + ' L' + (cx + b * 1.6) + ' ' + (by - b) + ' V' + (by + b) + ' Z" fill="#d81e2b"/><path d="M' + cx + ' ' + by + ' l-' + b + ' ' + (b * 2.4) + ' M' + cx + ' ' + by + ' l' + b + ' ' + (b * 2.4) + '" stroke="#d81e2b" stroke-width="' + (b * 0.6) + '"/><circle cx="' + cx + '" cy="' + by + '" r="' + (b * 0.5) + '" fill="#a8151f"/>';
}
// a string of coloured bulbs drooping under a ride, from cx - rx to cx + rx
function fairyLights(cx, rx) {
  const x0 = cx - rx, x1 = cx + rx, sag = 7, y = 211;
  let s = '<path d="M' + x0 + ' ' + y + ' Q' + (x0 + rx / 2) + ' ' + (y + sag * 2) + ' ' + cx + ' ' + y + ' Q' + (x1 - rx / 2) + ' ' + (y + sag * 2) + ' ' + x1 + ' ' + y + '" stroke="#2b3a2b" stroke-width="1.4" fill="none"/>';
  const n = Math.max(8, Math.round(rx / 9));
  for (let i = 1; i < n * 2; i++) {
    const t = i / (n * 2), half = t < 0.5 ? t * 2 : (t - 0.5) * 2, x = x0 + t * rx * 2, yy = y + sag * 4 * half * (1 - half), c = XMAS_COLS[i % XMAS_COLS.length];
    s += '<circle class="st-glow" style="animation-delay:-' + (i * 0.23 % 2).toFixed(2) + 's" cx="' + x.toFixed(1) + '" cy="' + (yy + 4).toFixed(1) + '" r="4.6" fill="' + c + '" opacity=".55" filter="url(#stBlur)"/><ellipse cx="' + x.toFixed(1) + '" cy="' + (yy + 4).toFixed(1) + '" rx="2" ry="3" fill="' + c + '"/>';
  }
  return s;
}
function reindeer() {
  return '<g transform="translate(116 168)"><path d="M16 28 Q4 24 6 14 Q12 22 20 24 Z" fill="#7a5532"/>' +
    '<path d="M18 40 L16 62 M26 42 L26 62 M48 42 L50 62 M56 40 L58 62" stroke="#6b4627" stroke-width="5" stroke-linecap="round"/><path d="M12 62 h8 M22 62 h8 M46 62 h8 M54 62 h8" stroke="#2b2118" stroke-width="3" stroke-linecap="round"/>' +
    '<ellipse cx="38" cy="34" rx="25" ry="13" fill="#9a6a42"/><ellipse cx="40" cy="38" rx="15" ry="7" fill="#d9b68c"/><path d="M14 34 Q14 46 36 46" stroke="#c8253a" stroke-width="3" fill="none"/><circle cx="24" cy="44" r="3" fill="#f6c90e"/>' +
    '<path d="M60 30 Q66 18 66 10" stroke="#9a6a42" stroke-width="11" stroke-linecap="round"/>' +
    '<path d="M60 -6 Q56 -18 60 -26 M58 -14 L50 -20 M66 -6 Q72 -18 70 -28 M70 -16 L78 -22" stroke="#8a6a3c" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="66" cy="4" rx="12" ry="10" fill="#9a6a42"/><path d="M56 -2 Q48 -6 50 2 Z M76 -2 Q84 -6 82 2 Z" fill="#7a5532"/><ellipse cx="76" cy="10" rx="9" ry="6" fill="#b48356"/>' +
    '<circle cx="63" cy="1" r="2" fill="#1f1a17"/><circle cx="71" cy="1" r="2" fill="#1f1a17"/><circle class="st-glow" cx="84" cy="10" r="5" fill="#ff3b3b" opacity=".6" filter="url(#stBlur)"/><circle cx="84" cy="10" r="4.4" fill="#e81f2a"/><circle cx="82.6" cy="8.6" r="1.3" fill="#fff" opacity=".8"/></g>';
}
function xmasTree() {
  let s = '<rect x="44" y="196" width="14" height="18" fill="#6b4423"/><path d="M51 92 L22 140 H34 L12 176 H28 L4 206 H98 L74 176 H90 L68 140 H80 Z" fill="#2e8b4f" stroke="#226b3c" stroke-width="2" stroke-linejoin="round"/>';
  s += '<path d="M30 132 Q52 142 72 128 M20 168 Q52 182 84 164 M12 198 Q52 214 92 194" stroke="#f6c90e" stroke-width="2.2" fill="none" stroke-dasharray="1 4" stroke-linecap="round"/>';
  [[40, 124, "#e03a2f"], [62, 136, "#38c6f4"], [30, 156, "#f6c90e"], [68, 160, "#ff5fa2"], [48, 172, "#e03a2f"], [22, 190, "#38c6f4"], [76, 188, "#f6c90e"], [52, 196, "#ff5fa2"]].forEach(([x, y, c]) => { s += bauble(x, y, 4.6, c); });
  s += stStar(51, 92, 10, "#f6c90e");
  s += '<rect x="64" y="200" width="24" height="20" rx="2" fill="#2557d6"/><path d="M76 200 V220 M64 210 H88" stroke="#f6c90e" stroke-width="3"/><rect x="10" y="204" width="20" height="16" rx="2" fill="#e03a2f"/><path d="M20 204 V220 M10 212 H30" stroke="#fff" stroke-width="2.6"/><rect x="90" y="208" width="16" height="12" rx="2" fill="#8a4bd0"/><path d="M98 208 V220" stroke="#f6c90e" stroke-width="2.4"/>';
  return s;
}
function pohutukawaBeach() {
  let s = '<rect width="400" height="240" fill="#8fd3f4"/><rect y="120" width="400" height="80" fill="#2a9fd0"/><path d="M0 128 Q60 122 120 128 T240 128 T360 128 T480 128" stroke="#cfeefa" stroke-width="2" fill="none" opacity=".7"/>';
  s += '<path d="M220 120 Q260 92 300 104 Q330 96 360 120 Z" fill="#5f8f6a" opacity=".85"/><circle cx="340" cy="40" r="18" fill="#ffe58a"/>';
  s += '<path d="M0 182 Q200 168 400 186 V240 H0 Z" fill="#f2dfb0"/><path d="M0 198 Q200 186 400 202" stroke="#e6cf98" stroke-width="2" fill="none"/>';
  s += '<path d="M60 222 Q64 180 50 150 Q44 130 60 110 M60 170 Q86 150 102 118 M54 140 Q30 128 18 108" stroke="#5a3a22" stroke-width="9" fill="none" stroke-linecap="round"/>';
  const blobs = [[22, 82, 34], [64, 66, 40], [108, 84, 34], [40, 106, 26], [92, 108, 26], [146, 98, 22]];
  blobs.forEach(([x, y, r]) => { s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * 0.72) + '" fill="#2f6b3a"/>'; });
  blobs.forEach(([x, y, r], b) => { for (let i = 0; i < 9; i++) { const a = i * 2.4 + b, d = 0.25 + (i % 3) * 0.25; s += '<circle cx="' + (x + Math.cos(a) * r * d).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * 0.72 * d).toFixed(1) + '" r="' + (i % 3 ? 3.4 : 4.4) + '" fill="' + (i % 4 ? "#d81e2b" : "#ff4d4d") + '"/>'; } });
  s += '<rect y="222" width="400" height="18" fill="#e6cf98"/><path d="M0 223 H400" stroke="rgba(0,0,0,.12)" stroke-width="2"/>';
  return s;
}
function jingleArt() {
  return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M40 20 Q50 8 60 20" stroke="#c8253a" stroke-width="5" fill="none"/>' +
    '<circle cx="34" cy="56" r="20" fill="url(#stGold)" stroke="#a87a0a" stroke-width="2"/><path d="M22 56 H46" stroke="#a87a0a" stroke-width="3"/><circle cx="34" cy="66" r="3.4" fill="#5a3f0a"/>' +
    '<circle cx="66" cy="56" r="20" fill="url(#stGold)" stroke="#a87a0a" stroke-width="2"/><path d="M54 56 H78" stroke="#a87a0a" stroke-width="3"/><circle cx="66" cy="66" r="3.4" fill="#5a3f0a"/>' +
    '<path d="M40 22 Q34 30 34 36 M60 22 Q66 30 66 36" stroke="#c8253a" stroke-width="4" fill="none"/><path d="M44 18 L36 10 L36 26 Z M56 18 L64 10 L64 26 Z" fill="#c8253a"/><circle cx="50" cy="18" r="5" fill="#a8151f"/>' +
    '<path d="M14 30 l-6 -4 M10 44 l-7 0 M86 30 l6 -4 M90 44 l7 0" stroke="#f6c90e" stroke-width="3" stroke-linecap="round"/></svg>';
}

ST_ITEMS.push(
  /* the paramedic (right hand at 167, 306) */
  { id: "candycane", slot: "hand", name: "Giant candy cane", price: 120, svg: candyStripe("M170 446 V196 Q170 160 200 160 Q230 160 230 194", 15), crop: "56 120 200 330" },
  { id: "present", slot: "hand", name: "Wrapped present", price: 60, svg: '<rect x="142" y="282" width="54" height="44" rx="3" fill="#e03a2f"/><rect x="138" y="272" width="62" height="14" rx="3" fill="#c42e25"/><path d="M169 272 V326" stroke="#f6c90e" stroke-width="8"/><path d="M142 302 H196" stroke="#f6c90e" stroke-width="6"/><path d="M169 272 Q150 252 148 266 Q148 274 169 272 Q188 252 190 266 Q190 274 169 272 Z" fill="#f6c90e" stroke="#d9a514" stroke-width="1.5"/>' },
  { id: "antlerband", slot: "hat", name: "Reindeer antlers", price: 100, svg: '<path d="M30 58 Q32 -4 100 -6 Q168 -4 170 58" stroke="#6b4423" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<g stroke="#8a6a3c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M62 2 Q52 -36 30 -58 M48 -28 L22 -32 M40 -46 Q46 -64 40 -76 M138 2 Q148 -36 170 -58 M152 -28 L178 -32 M160 -46 Q154 -64 160 -76"/></g>' +
      '<ellipse cx="46" cy="14" rx="13" ry="6" fill="#7a5532" transform="rotate(-30 46 14)"/><ellipse cx="154" cy="14" rx="13" ry="6" fill="#7a5532" transform="rotate(30 154 14)"/>', crop: "-12 -96 224 210" },
  { id: "elfhat", slot: "hat", name: "Elf hat", price: 100, svg: '<path d="M38 50 Q50 -30 112 -46 Q170 -60 206 -26 Q172 -40 150 -10 Q160 20 162 50 Z" fill="#2e9b55"/><path d="M88 -30 Q120 -46 160 -40" stroke="#226b3c" stroke-width="3" fill="none"/>' +
      '<path d="M24 46 L40 30 L56 46 L72 30 L88 46 L104 30 L120 46 L136 30 L152 46 L168 30 L178 46 V60 H24 Z" fill="#d81e2b"/><path d="M24 60 H178" stroke="#a8151f" stroke-width="3"/>' +
      '<circle cx="206" cy="-24" r="9" fill="url(#stGold)" stroke="#a87a0a" stroke-width="1.5"/><path d="M200 -24 H212" stroke="#a87a0a" stroke-width="1.5"/>', crop: "-12 -78 236 196" },
  { id: "rednose", slot: "face", name: "Rudolph nose", price: 40, svg: '<circle class="st-glow" cx="100" cy="116" r="17" fill="#ff3b3b" opacity=".45" filter="url(#stBlur)"/><circle cx="100" cy="116" r="12.5" fill="#e81f2a" stroke="#b5141d" stroke-width="1.5"/><circle cx="96" cy="111" r="3.6" fill="#fff" opacity=".75"/>' },
  { id: "tinsel", slot: "neck", name: "Tinsel scarf", price: 80, svg: () => {
      let s = '<path d="M76 200 Q78 244 100 260 Q122 244 124 200" stroke="#d9a514" stroke-width="9" fill="none"/>';
      for (let i = 0; i <= 44; i++) {
        const t = i / 44, u = 1 - t, x = u * u * 76 + 2 * u * t * 100 + t * t * 124, y = u * u * 200 + 2 * u * t * 290 + t * t * 200;
        const c = Math.floor(i / 4) % 3 === 1 ? "#e03a2f" : (i % 2 ? "#ffd23f" : "#f0b80a");
        for (let k = 0; k < 7; k++) { const a = k * 0.9 + i * 1.7; s += '<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + ' l' + (Math.cos(a) * 6.5).toFixed(1) + ' ' + (Math.sin(a) * 6.5).toFixed(1) + '" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round"/>'; }
        if (i % 6 === 3) s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.6" fill="#fff"/>';
      }
      return s;
    } },
  /* the ride */
  { id: "fairyglow", slot: "glow", role: "para", name: "Fairy lights", price: 150 },
  { id: "grillewreath", slot: "decal", role: "para", name: "Wreath on the grille", price: 80 },
  { id: "jingle", slot: "horn", role: "para", name: "Jingle Bells", price: 100 },
  /* the station */
  { id: "xmaslounge", slot: "slounge", name: "Tree with presents", price: 200 },
  { id: "door_wreath", slot: "sdoor", name: "Door with a wreath", price: 150 },
  { id: "pohutukawabeach", slot: "bg", role: "para", name: "Pōhutukawa beach", price: 250 },
  { id: "reindeer", slot: "buddy", name: "Reindeer", price: 300 },
  { id: "title_helper", slot: "title", name: "Santa's Little Helper", price: 150, col: "#c8253a" },
  { id: "title_meri", slot: "title", name: "Meri Kirihimete", price: 150, col: "#1f7a4d" }
);

/* ================= Romania (December 2026): the same 15 items in every app ================= */
const RO = { blue: "#002b7f", yellow: "#fcd116", red: "#ce1126" };
ST_FLAGS.romania = () => stripesV([RO.blue, RO.yellow, RO.red]);
ST_ITEMS.push(
  { id: "flag_romania", slot: "flag", name: "Romania", price: 60, flag: "romania" },
  { id: "caciula", slot: "hat", name: "Căciulă (sheepskin hat)", price: 140, svg: () => {
      let s = '<path d="M34 54 Q30 6 40 -30 Q100 -44 160 -30 Q170 6 166 54 Q100 44 34 54 Z" fill="#2a2420"/>';
      for (let i = 0; i < 60; i++) { const x = 42 + (i * 23) % 118, y = -28 + (i * 37) % 78; s += '<circle cx="' + x + '" cy="' + y + '" r="4.2" fill="none" stroke="#5a4f47" stroke-width="2.2"/>'; }
      return s + '<path d="M36 52 Q100 42 164 52" stroke="#1a1512" stroke-width="5" fill="none"/>';
    } },
  { id: "martisor", slot: "neck", name: "Mărțișor", price: 80, svg: '<g transform="translate(128 232)"><path d="M0 0 L-4 14 M0 0 L4 14" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M0 0 L-4 14 M0 0 L4 14" stroke="#d7263d" stroke-width="2.4" stroke-dasharray="2.5 2.5"/><path d="M0 0 q-10 -10 -12 0 q2 8 12 0 q10 -10 12 0 q-2 8 -12 0" stroke="#fff" stroke-width="2.4" fill="none"/><path d="M0 0 q-10 -10 -12 0 q2 8 12 0 q10 -10 12 0 q-2 8 -12 0" stroke="#d7263d" stroke-width="2.4" fill="none" stroke-dasharray="2.5 2.5"/><path transform="translate(0 21) scale(.45)" d="M0 14 C-22 0 -26 -14 -14 -20 C-7 -23 -2 -19 0 -14 C2 -19 7 -23 14 -20 C26 -14 22 0 0 14 Z" fill="#d7263d" stroke="#8f1d16" stroke-width="2"/></g>' },
  { id: "roscarf", slot: "neck", name: "Tricolour scarf", price: 80, svg: '<path d="M74 200 Q80 244 100 252 Q120 244 126 200" stroke="' + RO.blue + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M74 200 Q80 244 100 252 Q120 244 126 200" stroke="' + RO.yellow + '" stroke-width="5" fill="none"/>' +
      '<g transform="rotate(-8 118 240)"><rect x="108" y="236" width="24" height="54" fill="' + RO.yellow + '"/><rect x="108" y="236" width="8" height="54" fill="' + RO.blue + '"/><rect x="124" y="236" width="8" height="54" fill="' + RO.red + '"/><path d="M110 290 v7 M115 290 v7 M120 290 v7 M125 290 v7 M130 290 v7" stroke="' + RO.red + '" stroke-width="2"/></g>' },
  { id: "covrig", slot: "hand", name: "Covrig (pretzel ring)", price: 60, svg: '<circle cx="168" cy="286" r="20" fill="none" stroke="#b8732e" stroke-width="12"/><circle cx="168" cy="286" r="20" fill="none" stroke="#d99a4e" stroke-width="7"/><g fill="#fff6d8"><circle cx="152" cy="276" r="1.6"/><circle cx="160" cy="268" r="1.6"/><circle cx="172" cy="266" r="1.6"/><circle cx="183" cy="272" r="1.6"/><circle cx="188" cy="284" r="1.6"/><circle cx="184" cy="298" r="1.6"/><circle cx="150" cy="292" r="1.6"/><circle cx="156" cy="302" r="1.6"/></g><path d="M156 274 l10 6 M170 268 l6 10 M182 280 l-10 6" stroke="#8a5320" stroke-width="2" stroke-linecap="round"/>' },
  { id: "nai", slot: "music", name: "Nai (pan flute)", price: 160, svg: () => {
      let s = '<g transform="translate(64 226) rotate(-14)">';
      for (let i = 0; i < 12; i++) { const h = 56 - i * 3.6, x = i * 6.2; s += '<rect x="' + x.toFixed(1) + '" y="0" width="5.6" height="' + h.toFixed(1) + '" rx="2.2" fill="' + (i % 2 ? "#d9a35a" : "#e6b874") + '" stroke="#a8743a" stroke-width="1"/>'; }
      return s + '<path d="M-2 12 Q36 8 76 12" stroke="#5a3518" stroke-width="3.4" fill="none"/></g>';
    } },
  { id: "robear", slot: "buddy", name: "Carpathian brown bear", price: 300 },
  { id: "lynx", slot: "buddy", name: "Carpathian lynx", price: 300 },
  { id: "carpathiandog", slot: "buddy", name: "Carpathian shepherd dog", price: 300 },
  { id: "stork", slot: "buddy", name: "White stork", price: 250 },
  { id: "ropelican", slot: "buddy", name: "Danube pelican", price: 300 },
  { id: "carpathians", slot: "bg", role: "para", name: "Carpathian castle", price: 250 },
  { id: "transfagarasan", slot: "bg", role: "para", name: "Transfăgărășan road", price: 300 },
  { id: "danubedelta", slot: "bg", role: "para", name: "Danube Delta", price: 250 },
  { id: "title_noroc", slot: "title", name: "Noroc!", price: 150, col: "#002b7f" }
);
function stBuddyRo(id) {
  if (id === "robear") return '<g transform="translate(120 168)"><ellipse cx="30" cy="56" rx="28" ry="3" fill="rgba(0,0,0,.15)"/><ellipse cx="30" cy="36" rx="25" ry="19" fill="#6b4423"/><ellipse cx="30" cy="40" rx="14" ry="12" fill="#8a5a33"/><path d="M10 28 Q6 40 14 44 M50 28 Q54 40 46 44" stroke="#5f3c1f" stroke-width="9" stroke-linecap="round" fill="none"/><ellipse cx="15" cy="52" rx="9" ry="5.5" fill="#5a3a1e"/><ellipse cx="45" cy="52" rx="9" ry="5.5" fill="#5a3a1e"/><ellipse cx="15" cy="52.5" rx="4" ry="2.6" fill="#c9a27a"/><ellipse cx="45" cy="52.5" rx="4" ry="2.6" fill="#c9a27a"/><circle cx="17" cy="-4" r="6.5" fill="#6b4423"/><circle cx="43" cy="-4" r="6.5" fill="#6b4423"/><circle cx="17" cy="-4" r="3.2" fill="#a0714a"/><circle cx="43" cy="-4" r="3.2" fill="#a0714a"/><circle cx="30" cy="8" r="16" fill="#6b4423"/><ellipse cx="30" cy="14" rx="8.5" ry="6.5" fill="#b48a5e"/><ellipse cx="30" cy="11" rx="3.6" ry="2.6" fill="#1a1411"/><path d="M27 16 Q30 19 33 16" stroke="#1a1411" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="23.5" cy="4" r="2.1" fill="#1a1411"/><circle cx="36.5" cy="4" r="2.1" fill="#1a1411"/><circle cx="24.2" cy="3.3" r=".7" fill="#fff"/><circle cx="37.2" cy="3.3" r=".7" fill="#fff"/></g>';
  if (id === "lynx") return '<g transform="translate(120 170)"><path d="M52 44 Q63 40 62 30" stroke="#c79a62" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M61.5 32 Q62.5 29 62 27" stroke="#2a2018" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M10 52 Q4 26 22 17 Q42 10 52 26 Q59 40 55 52 Z" fill="#c79a62"/><circle cx="40" cy="30" r="1.8" fill="#8a6238"/><circle cx="47" cy="38" r="1.6" fill="#8a6238"/><circle cx="36" cy="42" r="1.7" fill="#8a6238"/><circle cx="46" cy="47" r="1.5" fill="#8a6238"/><circle cx="12" cy="40" r="1.5" fill="#8a6238"/><rect x="15" y="36" width="8" height="17" rx="3.5" fill="#d8b07a"/><rect x="27" y="36" width="8" height="17" rx="3.5" fill="#d8b07a"/><path d="M13 4 L11 -11 L21 0 Z M35 4 L37 -11 L27 0 Z" fill="#c79a62"/><path d="M11 -11 L10 -18 M37 -11 L38 -18" stroke="#2a2018" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="12" r="12.5" fill="#d0a56c"/><path d="M11 13 Q7 25 16 25 Q24 30 32 25 Q41 25 37 13 Q36 22 24 22 Q12 22 11 13 Z" fill="#efe0c4"/><path d="M13 15 L7 22 M35 15 L41 22" stroke="#2a2018" stroke-width="1.4"/><ellipse cx="19" cy="10" rx="2.8" ry="2.4" fill="#c9d65a"/><ellipse cx="29" cy="10" rx="2.8" ry="2.4" fill="#c9d65a"/><ellipse cx="19" cy="10" rx="1" ry="2" fill="#1f1a17"/><ellipse cx="29" cy="10" rx="1" ry="2" fill="#1f1a17"/><path d="M22 15 H26 L24 17.5 Z" fill="#8a4a3a"/><path d="M24 17.5 V19 M24 19 Q21 21 19.5 19.5 M24 19 Q27 21 28.5 19.5" stroke="#5a3a2a" stroke-width="1" fill="none"/></g>';
  if (id === "carpathiandog") return '<g transform="translate(126 176)"><path class="st-tail" d="M50 26 Q66 22 62 6" stroke="#8a7a66" stroke-width="7" stroke-linecap="round" fill="none"/><ellipse cx="32" cy="30" rx="22" ry="13" fill="#a8977f"/><ellipse cx="30" cy="24" rx="16" ry="6" fill="#5a4e42"/><rect x="14" y="32" width="8" height="16" rx="3" fill="#a8977f"/><rect x="40" y="32" width="8" height="16" rx="3" fill="#a8977f"/><ellipse cx="22" cy="36" rx="10" ry="8" fill="#e8ddcb"/><circle cx="10" cy="14" r="13" fill="#a8977f"/><path d="M2 6 L0 -8 L10 2 Z M14 2 L20 -8 L20 6 Z" fill="#5a4e42"/><ellipse cx="2" cy="20" rx="8" ry="6" fill="#e8ddcb"/><circle cx="-4" cy="18" r="2.6" fill="#222"/><circle cx="8" cy="11" r="2" fill="#222"/><path d="M-2 24 Q2 27 6 24" stroke="#222" stroke-width="1.4" fill="none"/></g>';
  if (id === "stork") return '<g transform="translate(130 150)"><path d="M14 40 L12 72 M22 40 L24 72" stroke="#d8442a" stroke-width="2.6" stroke-linecap="round"/><path d="M6 72 H17 M20 72 H30" stroke="#d8442a" stroke-width="2.4" stroke-linecap="round"/><path d="M2 30 Q4 20 20 22 Q34 24 34 32 Q30 42 14 42 Q4 40 2 30 Z" fill="#ffffff" stroke="#d9dde2" stroke-width="1"/><path d="M2 30 Q-4 34 -6 40 Q4 40 14 42 Q8 36 6 30 Z" fill="#1d1d24"/><path d="M30 26 Q36 14 31 4" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="31" cy="3" r="5" fill="#ffffff" stroke="#d9dde2" stroke-width="1"/><path d="M35 1 L54 6 L35 6 Z" fill="#e0562e"/><circle cx="32.5" cy="1.8" r="1.1" fill="#1f1a17"/></g>';
  if (id === "ropelican") return '<g transform="translate(112 166)"><ellipse cx="30" cy="58" rx="20" ry="2.6" fill="rgba(0,0,0,.15)"/><path d="M26 44 L24 58 M36 44 L38 58" stroke="#f0a35a" stroke-width="3" stroke-linecap="round"/><path d="M18 58 h10 M34 58 h10" stroke="#f0a35a" stroke-width="3" stroke-linecap="round"/><ellipse cx="30" cy="34" rx="22" ry="14" fill="#fbf3ee"/><path d="M8 32 Q2 36 4 42 Q12 42 18 40 Z" fill="#26262b"/><path d="M12 30 Q30 22 50 32 Q44 44 22 44 Q14 40 12 30 Z" fill="#f4e7e1" stroke="#e3d3cb" stroke-width="1"/><path d="M44 28 Q54 18 50 4" stroke="#fbf3ee" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M45 -3 q-5 -1 -7 -5" stroke="#f3e2c8" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="50" cy="0" r="8" fill="#fbf3ee"/><path d="M55 3 L82 9 Q70 21 58 13 Z" fill="#f08a3c"/><path d="M55 -2 L84 6 L82 9 L55 3 Z" fill="#f2c14e"/><circle cx="83.6" cy="7.2" r="1.6" fill="#e0533a"/><circle cx="52" cy="-1" r="2.6" fill="#f6c3b0"/><circle cx="52" cy="-1" r="1.3" fill="#111"/></g>';
  return "";
}
function stBgRo(id) {
  if (id === "carpathians") {
    let s = '<rect width="400" height="240" fill="#bfe3f7"/><circle cx="196" cy="30" r="15" fill="#fff3b0"/>';
    s += '<path d="M0 118 L46 66 L84 98 L136 44 L186 92 L236 54 L290 102 L346 48 L400 88 V240 H0 Z" fill="#8fa5b8"/>';
    [[46, 66], [136, 44], [236, 54], [346, 48]].forEach(([x, y]) => { s += '<path d="M' + x + ' ' + y + ' l-10 12 l5 -1 l5 5 l5 -5 l5 2 Z" fill="#fff"/>'; });
    s += '<path d="M0 150 Q70 116 150 140 Q210 126 262 100 Q302 82 344 98 Q378 110 400 112 V240 H0 Z" fill="#4f8a4a"/>';
    const tree = (x, y, h) => '<path d="M' + x + ' ' + (y - h) + ' l' + (h * 0.34) + ' ' + h + ' h' + (-h * 0.68) + ' Z" fill="#2f5d3a"/><rect x="' + (x - 1.5) + '" y="' + y + '" width="3" height="5" fill="#4a3422"/>';
    [[20, 150, 26], [44, 142, 30], [70, 146, 24], [112, 150, 28], [140, 148, 22], [190, 138, 26], [214, 128, 22], [372, 118, 22], [392, 120, 18]].forEach(([x, y, h]) => { s += tree(x, y, h); });
    // the castle: white walls and terracotta roofs on the hilltop
    s += '<path d="M266 102 L274 70 H330 L338 102 Z" fill="#9a8f7c"/>';
    s += '<rect x="278" y="58" width="48" height="30" fill="#f1ece0"/><path d="M274 60 L302 42 L330 60 Z" fill="#c2603a"/>';
    s += '<rect x="268" y="48" width="15" height="40" fill="#ebe4d4"/><path d="M265 49 L275.5 26 L286 49 Z" fill="#b5532e"/>';
    s += '<rect x="318" y="40" width="17" height="48" fill="#ebe4d4"/><path d="M315 41 L326.5 16 L338 41 Z" fill="#b5532e"/>';
    s += '<rect x="296" y="66" width="7" height="10" rx="3.5" fill="#3a3a44"/><rect x="273" y="60" width="5" height="7" rx="2.5" fill="#3a3a44"/><rect x="324" y="52" width="5" height="7" rx="2.5" fill="#3a3a44"/><rect x="286" y="68" width="5" height="7" rx="2.5" fill="#3a3a44"/><rect x="312" y="68" width="5" height="7" rx="2.5" fill="#3a3a44"/>';
    s += '<path d="M0 196 Q200 186 400 196 V222 H0 Z" fill="#6a9b55"/>';
    s += '<rect y="222" width="400" height="18" fill="#8a8f94"/><path d="M0 223 H400" stroke="rgba(0,0,0,.18)" stroke-width="2"/>';
    return s;
  }
  const ground = (c, line) => '<rect y="222" width="400" height="18" fill="' + c + '"/><path d="M0 223 H400" stroke="' + (line || "rgba(0,0,0,.18)") + '" stroke-width="2"/>';
  if (id === "transfagarasan") {
    let s = '<rect width="400" height="240" fill="url(#stBeachSky)"/><ellipse cx="320" cy="26" rx="40" ry="10" fill="#fff" opacity=".85"/>';
    s += '<path d="M-10 140 L50 70 L90 100 L140 40 L190 92 L240 52 L300 104 L350 60 L410 110 V160 H-10 Z" fill="#7f8f9f"/><path d="M140 40 L154 58 L144 56 L134 64 L128 54 Z M240 52 L254 70 L244 68 L234 76 L228 66 Z M350 60 L362 76 L352 74 L344 82 Z M50 70 L62 84 L52 82 L42 90 Z" fill="#fff"/>';
    s += '<path d="M-10 150 Q100 120 200 140 T410 130 V222 H-10 Z" fill="#5f8f4a"/>';
    // the famous switchbacks climbing the valley
    s += '<path d="M120 222 Q70 206 130 196 Q200 186 140 176 Q80 168 150 158 Q214 150 160 142 Q118 136 170 128" stroke="#5b6068" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 222 Q70 206 130 196 Q200 186 140 176 Q80 168 150 158 Q214 150 160 142 Q118 136 170 128" stroke="#fff" stroke-width="1.2" stroke-dasharray="5 5" fill="none"/>';
    [[30, 170], [56, 186], [210, 170], [236, 160], [20, 200], [96, 150]].forEach(([x, y]) => { s += '<path d="M' + x + ' ' + (y - 16) + ' L' + (x - 7) + ' ' + y + ' H' + (x + 7) + ' Z" fill="#2f5d3a"/>'; });
    return s + ground("#8a8f96");
  }
  if (id === "danubedelta") {
    let s = '<rect width="400" height="240" fill="url(#stBeachSky)"/><rect y="132" width="400" height="90" fill="#5b9fc0"/>';
    [[40, 156], [140, 170], [80, 196], [180, 206]].forEach(([x, y]) => { s += '<path d="M' + x + ' ' + y + ' q8 -4 16 0 t16 0" stroke="#cfe8f5" stroke-width="2" fill="none"/>'; });
    s += '<path d="M0 132 Q40 120 80 132 Q120 122 160 132 Q220 118 280 132 Q340 122 400 132 V140 H0 Z" fill="#6f8f3a"/>';
    for (let i = 0; i < 46; i++) { const x = (i * 37) % 400, h = 16 + (i * 13) % 22; s += '<path d="M' + x + ' 136 Q' + (x + 2) + ' ' + (136 - h / 2) + ' ' + (x + (i % 2 ? 3 : -2)) + ' ' + (136 - h) + '" stroke="#8aa04a" stroke-width="2" fill="none"/>' + (i % 3 ? "" : '<ellipse cx="' + (x + (i % 2 ? 3 : -2)) + '" cy="' + (136 - h) + '" rx="2" ry="5" fill="#6b4a2a"/>'); }
    [[60, 40], [90, 30], [120, 44]].forEach(([x, y]) => { s += '<path d="M' + (x - 10) + ' ' + y + ' Q' + (x - 4) + ' ' + (y - 6) + ' ' + x + ' ' + y + ' Q' + (x + 4) + ' ' + (y - 6) + ' ' + (x + 10) + ' ' + y + '" stroke="#fbf4f0" stroke-width="3" fill="none" stroke-linecap="round"/>'; });
    s += '<g transform="translate(150 150)"><ellipse cx="0" cy="10" rx="14" ry="7" fill="#fbf4f0"/><path d="M8 6 Q12 -6 10 -12" stroke="#fbf4f0" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="10" cy="-13" r="4.4" fill="#fbf4f0"/><path d="M13 -13 L30 -9 L13 -10 Z" fill="#f39a1e"/></g>';
    return s + ground("#b8a878");
  }
  return null;
}
// ids the Romanian items had in earlier versions of some apps, and the shared id they now use
const RO_OLD_IDS = { bear: "robear", bearcub: "robear", rolynx: "lynx", bird_pelican: "ropelican", rotitle: "title_noroc" };
/* ---------- Portugal ---------- */
const PT = { green: "#046a38", red: "#da291c" };
ST_FLAGS.portugal = () => '<rect width="60" height="36" fill="#da291c"/><rect width="24" height="36" fill="#046a38"/><circle cx="24" cy="18" r="9" fill="none" stroke="#ffd700" stroke-width="1.6"/><ellipse cx="24" cy="18" rx="9" ry="3" fill="none" stroke="#ffd700" stroke-width="1"/><path d="M15.5 14.5 Q24 21 32.5 14.5 M24 9 V27" stroke="#ffd700" stroke-width="1" fill="none"/><path d="M20 12.5 H28 V20 Q28 24 24 25.4 Q20 24 20 20 Z" fill="#fff" stroke="#da291c" stroke-width="1.4"/><g fill="#003399"><rect x="23.2" y="14.6" width="1.6" height="2.2"/><rect x="21.4" y="17.4" width="1.6" height="2.2"/><rect x="23.2" y="17.4" width="1.6" height="2.2"/><rect x="25" y="17.4" width="1.6" height="2.2"/><rect x="23.2" y="20.2" width="1.6" height="2.2"/></g>';
ST_ITEMS.push(
  { id: "flag_portugal", slot: "flag", name: "Portugal", price: 60, flag: "portugal" },
  { id: "barrete", slot: "hat", name: "Barrete verde", price: 120, svg: '<path d="M138 -10 Q184 -6 196 50 Q190 56 182 52 Q174 14 132 6 Z" fill="#1f7a3a"/><path d="M182 52 Q191 60 198 50 Q201 64 191 69 Q183 65 182 52 Z" fill="#c8102e"/><path d="M48 40 Q46 -16 100 -20 Q146 -18 152 30 L152 40 Q100 30 48 40 Z" fill="#1f7a3a"/><path d="M66 -8 Q100 -22 134 -8" stroke="#16602d" stroke-width="3" fill="none"/><path d="M46 30 Q100 20 154 30 L155 46 Q100 36 45 46 Z" fill="#c8102e"/><path d="M47 38 Q100 28 153 38" stroke="#a50d26" stroke-width="1.5" fill="none"/>' },
  { id: "ptscarf", slot: "neck", name: "Portugal scarf", price: 80, svg: '<path d="M74 200 Q80 244 100 252 Q120 244 126 200" stroke="#046a38" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M74 200 Q80 244 100 252 Q120 244 126 200" stroke="#da291c" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="rotate(-8 118 240)"><rect x="108" y="236" width="24" height="54" fill="#046a38"/><rect x="108" y="250" width="24" height="9" fill="#da291c"/><rect x="108" y="268" width="24" height="9" fill="#da291c"/><circle cx="120" cy="286" r="3" fill="none" stroke="#ffd700" stroke-width="1.4"/><path d="M110 290 v7 M115 290 v7 M120 290 v7 M125 290 v7 M130 290 v7" stroke="#046a38" stroke-width="2"/></g>' },
  { id: "azulejoshirt", slot: "top", name: "Azulejo shirt", price: 150, svg: '<defs><pattern id="stAzulT" width="18" height="18" patternUnits="userSpaceOnUse"><g transform="scale(1)"><rect width="18" height="18" fill="#f7f9fc"/><path d="M0 0 H18 V18" fill="none" stroke="#2b59a8" stroke-width="1"/><circle cx="9" cy="9" r="3" fill="#2b59a8"/><path d="M9 1.5 L11 6 L9 4.6 L7 6 Z M9 16.5 L11 12 L9 13.4 L7 12 Z M1.5 9 L6 7 L4.6 9 L6 11 Z M16.5 9 L12 7 L13.4 9 L12 11 Z" fill="#2b59a8"/><path d="M0 0 L3 3 M18 0 L15 3 M0 18 L3 15 M18 18 L15 15" stroke="#2b59a8" stroke-width="1.2"/></g></pattern></defs>' + stSleeves("url(#stAzulT)") + stTorso("url(#stAzulT)", CREW) },
  { id: "nata", slot: "hand", name: "Pastel de nata", price: 50, svg: '<path d="M148 300 Q150 313 168 314 Q186 313 188 300 Z" fill="#a8692a"/><ellipse cx="168" cy="300" rx="20" ry="8" fill="#c58a3e"/><path d="M152 298 Q154 304 156 297 M160 304 Q162 309 164 302 M172 304 Q174 309 176 302 M182 298 Q184 304 186 297" stroke="#a8692a" stroke-width="1.3" fill="none"/><ellipse cx="168" cy="298.5" rx="15.5" ry="5.6" fill="#f3c74c"/><ellipse cx="163" cy="297.5" rx="4.2" ry="1.9" fill="#8a4a1c" opacity=".85"/><ellipse cx="173" cy="299.5" rx="3" ry="1.4" fill="#8a4a1c" opacity=".8"/><ellipse cx="170" cy="295.8" rx="2" ry="1" fill="#8a4a1c" opacity=".7"/>' },
  { id: "galohand", slot: "hand", name: "Galo de Barcelos", price: 100, svg: '<g transform="translate(146 246) scale(1.12)"><path d="M28 18 Q44 4 40 -6 Q50 10 40 28 Z" fill="#1d1d24"/><path d="M30 16 Q40 6 38 -2" stroke="#d7263d" stroke-width="2" fill="none"/><path d="M33 21 Q45 12 45 2" stroke="#2557d6" stroke-width="2" fill="none"/><path d="M35 25 Q47 20 48 11" stroke="#f4c430" stroke-width="2" fill="none"/><path d="M6 22 Q4 41 20 43 Q37 43 37 26 Q35 16 22 16 Q14 16 13 8 Z" fill="#1d1d24"/><circle cx="11" cy="7" r="6.4" fill="#1d1d24"/><path d="M6 2 Q7 -5 10 -1 Q12 -6 14.5 0 Q17 -3 17 3 Z" fill="#d7263d"/><path d="M7 11 Q5.5 16 9 16 Q10.5 13 9 10 Z" fill="#d7263d"/><path d="M5 5.5 L-0.5 8 L5 9.5 Z" fill="#f4c430"/><circle cx="9.6" cy="5.6" r="1.4" fill="#fff"/><circle cx="9.4" cy="5.7" r=".6" fill="#1d1d24"/><path d="M21.0 30.9 L17.1 27.0 Q17.1 23.8 19.1 23.8 Q21.0 23.8 21.0 25.7 Q21.0 23.8 22.9 23.8 Q24.9 23.8 24.9 27.0 Z" fill="#d7263d"/><path d="M29.0 36.3 L25.7 33.0 Q25.7 30.2 27.4 30.2 Q29.0 30.2 29.0 31.9 Q29.0 30.2 30.6 30.2 Q32.3 30.2 32.3 33.0 Z" fill="#f4c430"/><path d="M15.0 38.0 L12.0 35.0 Q12.0 32.5 13.5 32.5 Q15.0 32.5 15.0 34.0 Q15.0 32.5 16.5 32.5 Q18.0 32.5 18.0 35.0 Z" fill="#ffffff"/><circle cx="24" cy="37" r="1.3" fill="#2557d6"/><circle cx="30" cy="25" r="1.2" fill="#ffffff"/><circle cx="12" cy="27" r="1.2" fill="#f4c430"/><path d="M17 42 V50 M25 42 V50 M13 50 H20 M21 50 H28" stroke="#f4c430" stroke-width="2.2" stroke-linecap="round"/><rect x="4" y="50" width="34" height="5" rx="2" fill="#f4c430" stroke="#a87e10" stroke-width="1"/></g>' },
  { id: "ptguitar", slot: "hand", name: "Portuguese guitar", price: 150, svg: '<g transform="translate(146 334) rotate(-38) scale(1.02)"><path d="M0 0 Q31 2 31 36 Q30 64 0 66 Q-30 64 -31 36 Q-31 2 0 0 Z" fill="#c4823e" stroke="#7a4a1c" stroke-width="2"/><circle cx="0" cy="24" r="8" fill="#3a2414"/><circle cx="0" cy="24" r="10.5" fill="none" stroke="#e8c27a" stroke-width="1.6" stroke-dasharray="2 2"/><rect x="-9" y="48" width="18" height="4" rx="1" fill="#3a2414"/><rect x="-4.5" y="-62" width="9" height="66" fill="#3a2414"/><path d="M-12 -62 Q-14 -80 0 -86 Q14 -80 12 -62 Z" fill="#c9a24a" stroke="#7a4a1c" stroke-width="1.5"/><circle cx="-11.0" cy="-72.0" r="2.4" fill="#e8c27a" stroke="#7a4a1c" stroke-width=".8"/><circle cx="-8.0" cy="-78.0" r="2.4" fill="#e8c27a" stroke="#7a4a1c" stroke-width=".8"/><circle cx="-4.0" cy="-81.0" r="2.4" fill="#e8c27a" stroke="#7a4a1c" stroke-width=".8"/><circle cx="0.0" cy="-82.0" r="2.4" fill="#e8c27a" stroke="#7a4a1c" stroke-width=".8"/><circle cx="4.0" cy="-81.0" r="2.4" fill="#e8c27a" stroke="#7a4a1c" stroke-width=".8"/><circle cx="8.0" cy="-78.0" r="2.4" fill="#e8c27a" stroke="#7a4a1c" stroke-width=".8"/><circle cx="11.0" cy="-72.0" r="2.4" fill="#e8c27a" stroke="#7a4a1c" stroke-width=".8"/><path d="M-5.0 50 L-2.2 -62" stroke="#f2f2f2" stroke-width=".55"/><path d="M-3.0 50 L-1.4 -62" stroke="#f2f2f2" stroke-width=".55"/><path d="M-1.0 50 L-0.5 -62" stroke="#f2f2f2" stroke-width=".55"/><path d="M1.0 50 L0.5 -62" stroke="#f2f2f2" stroke-width=".55"/><path d="M3.0 50 L1.4 -62" stroke="#f2f2f2" stroke-width=".55"/><path d="M5.0 50 L2.2 -62" stroke="#f2f2f2" stroke-width=".55"/></g>' },
  { id: "tram", slot: "vehicle", role: "para", name: "Lisbon tram", price: 400 },
  { id: "trambell", slot: "horn", role: "para", name: "Tram bell", price: 100 },
  { id: "azulejos", slot: "decal", role: "para", name: "Azulejo stickers", price: 80 },
  { id: "iblynx", slot: "buddy", name: "Iberian lynx", price: 300 },
  { id: "waterdog", slot: "buddy", name: "Portuguese water dog", price: 300 },
  { id: "galo", slot: "buddy", name: "Barcelos rooster", price: 250 },
  { id: "lisbon", slot: "bg", role: "para", name: "Lisbon tram street", price: 250 },
  { id: "algarve", slot: "bg", role: "para", name: "Algarve cliffs", price: 250 },
  { id: "belem", slot: "bg", role: "para", name: "Belém Tower", price: 250 },
  { id: "door_azulejo", slot: "sdoor", name: "Azulejo garage door", price: 150 },
  { id: "bica", slot: "scoffee", name: "Bica", price: 80 },
  { id: "pasteis", slot: "slounge", name: "Tray of pastéis", price: 120 },
  { id: "title_forca", slot: "title", name: "Força!", price: 150, col: "#046a38" },
  { id: "title_bora", slot: "title", name: "Bora lá!", price: 150, col: "#da291c" }
);
/* Queen Ballsey, a mushroom medic from Ballsey's Troop */
ST_ITEMS.push({ id: "ballsey", slot: "buddy", name: "Queen Ballsey", price: 300 });
const BALLSEY = '<g transform="translate(118 150)"><ellipse cx="30" cy="72" rx="24" ry="3" fill="rgba(0,0,0,.15)"/><ellipse cx="21" cy="69" rx="7" ry="4" fill="#6b4423"/><ellipse cx="39" cy="69" rx="7" ry="4" fill="#6b4423"/><rect x="15" y="58" width="12" height="11" rx="3" fill="#5b6b3a"/><rect x="33" y="58" width="12" height="11" rx="3" fill="#5b6b3a"/><path d="M12 44 Q12 38 20 38 H40 Q48 38 48 44 V62 Q48 64 46 64 H14 Q12 64 12 62 Z" fill="#5b6b3a"/><ellipse cx="18.0" cy="46.0" rx="4.0" ry="2.6" fill="#3f4d2a"/><ellipse cx="30.0" cy="52.0" rx="5.0" ry="3.0" fill="#7d8c50"/><ellipse cx="42.0" cy="47.0" rx="3.6" ry="2.4" fill="#3f4d2a"/><ellipse cx="22.0" cy="60.0" rx="4.4" ry="2.6" fill="#7d8c50"/><ellipse cx="38.0" cy="62.0" rx="4.0" ry="2.4" fill="#3f4d2a"/><ellipse cx="14.0" cy="54.0" rx="3.0" ry="2.0" fill="#7d8c50"/><ellipse cx="46.0" cy="56.0" rx="3.0" ry="2.0" fill="#7d8c50"/><rect x="12" y="55" width="36" height="4" fill="#6b4423"/><rect x="27" y="54.5" width="6" height="5" rx="1" fill="#c9a24a"/><ellipse cx="9" cy="49" rx="4.5" ry="8" fill="#5b6b3a" transform="rotate(14 9 49)"/><circle cx="8" cy="57" r="3.4" fill="#efe2c8"/><ellipse cx="51" cy="49" rx="4.5" ry="8" fill="#5b6b3a" transform="rotate(-14 51 49)"/><circle cx="52" cy="57" r="3.4" fill="#efe2c8"/><rect x="47" y="57" width="13" height="10" rx="2" fill="#8a5a32" stroke="#5a3a1c" stroke-width="1"/><path d="M53.5 59 V65 M50.5 62 H56.5" stroke="#d7263d" stroke-width="2"/><rect x="36" y="42" width="7" height="7" rx="1" fill="#fff"/><path d="M39.5 43.2 V47.8 M37.2 45.5 H41.8" stroke="#d7263d" stroke-width="1.8"/><rect x="17" y="43" width="12" height="4" rx="1" fill="#e8dcc0"/><text x="23" y="46.2" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="3" fill="#3a2a1a">QUEEN</text><path d="M21 38 Q18 48 24 52 Q30 54 30 48 M39 38 Q42 46 38 50" stroke="#2b2b33" stroke-width="1.6" fill="none"/><circle cx="38" cy="51" r="2.4" fill="#c7ccd2" stroke="#6f7884" stroke-width="1"/><ellipse cx="30" cy="30" rx="15" ry="13" fill="#efe2c8"/><ellipse cx="22" cy="34" rx="3" ry="1.8" fill="#f2b6a6" opacity=".7"/><ellipse cx="38" cy="34" rx="3" ry="1.8" fill="#f2b6a6" opacity=".7"/><circle cx="24.5" cy="29" r="3.8" fill="#14110f"/><circle cx="35.5" cy="29" r="3.8" fill="#14110f"/><circle cx="25.8" cy="27.6" r="1.3" fill="#fff"/><circle cx="36.8" cy="27.6" r="1.3" fill="#fff"/><path d="M28.4 33.4 Q30 34.6 31.6 33.4" stroke="#8a6a4a" stroke-width="1" fill="none"/><path d="M27 36 Q30 38.4 33 36" stroke="#8a6a4a" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M0 22 Q6 26 30 26 Q54 26 60 22 L58 19 Q30 23 2 19 Z" fill="#e8cfa0"/><path d="M8 21 L9 24 M15 22 L15.6 25 M22 22.6 L22.4 25.6 M30 23 V26 M38 22.6 L37.6 25.6 M45 22 L44.4 25 M52 21 L51 24" stroke="#c9ad7c" stroke-width="1"/><path d="M-1 20 Q-2 -6 30 -8 Q62 -6 61 20 Q30 25 -1 20 Z" fill="#c8392b"/><ellipse cx="12.0" cy="8.0" rx="3.4" ry="2.6" fill="#f6ead2"/><ellipse cx="24.0" cy="1.0" rx="3.0" ry="2.4" fill="#f6ead2"/><ellipse cx="37.0" cy="0.0" rx="3.4" ry="2.6" fill="#f6ead2"/><ellipse cx="49.0" cy="7.0" rx="3.0" ry="2.4" fill="#f6ead2"/><ellipse cx="6.0" cy="17.0" rx="2.4" ry="2.0" fill="#f6ead2"/><ellipse cx="54.0" cy="16.0" rx="2.6" ry="2.0" fill="#f6ead2"/><ellipse cx="30.0" cy="11.0" rx="2.6" ry="2.0" fill="#f6ead2"/><ellipse cx="18.0" cy="15.0" rx="2.0" ry="1.6" fill="#f6ead2"/><ellipse cx="43.0" cy="15.0" rx="2.2" ry="1.7" fill="#f6ead2"/><path d="M6 4 Q30 -12 54 4" stroke="#e05a48" stroke-width="2" fill="none" opacity=".6"/><path d="M21 -7 L22 -17 L26 -12 L30 -20 L34 -12 L38 -17 L39 -7 Z" fill="#e3b21b" stroke="#a87e10" stroke-width="1"/><circle cx="30" cy="-11" r="1.6" fill="#d7263d"/><circle cx="25" cy="-9.5" r="1" fill="#2557d6"/><circle cx="35" cy="-9.5" r="1" fill="#2557d6"/></g>';

ST_VEH.tram = eq => {
  let s = stGlow(eq, 280, 118);
  s += '<path d="M150 22 H400" stroke="#3a3a44" stroke-width="1.5"/><path d="M300 90 L252 23" stroke="#3a3a44" stroke-width="2.6"/><circle cx="252" cy="23" r="2.6" fill="#3a3a44"/>';
  s += '<path d="M150 216 H400" stroke="#9aa0a8" stroke-width="3"/><path d="M150 219.5 H400" stroke="#5a5f66" stroke-width="1.5"/>';
  s += '<rect x="196" y="192" width="58" height="12" rx="3" fill="#2b2b33"/><rect x="308" y="192" width="58" height="12" rx="3" fill="#2b2b33"/>';
  [208, 242, 320, 354].forEach(x => { s += '<circle cx="' + x + '" cy="206" r="9" fill="#3a3a44"/><circle cx="' + x + '" cy="206" r="3.4" fill="#9aa0a8"/>'; });
  s += '<rect x="176" y="88" width="210" height="12" rx="5" fill="#ece6d6"/><rect x="292" y="84" width="16" height="6" rx="2" fill="#555"/>';
  s += '<rect x="168" y="98" width="226" height="98" rx="12" fill="#f6c324"/><rect x="168" y="172" width="226" height="24" rx="6" fill="#e8b316"/>';
  s += '<rect x="168" y="150" width="226" height="5" fill="#fffaf0"/>';
  [180, 214, 248, 282, 316].forEach(x => { s += '<rect x="' + x + '" y="108" width="26" height="34" rx="3" fill="' + GLASS + '" stroke="#8a6a2a" stroke-width="2"/>'; });
  s += '<rect x="350" y="106" width="32" height="64" rx="3" fill="#e8b316" stroke="#8a6a2a" stroke-width="2"/><rect x="354" y="110" width="24" height="26" rx="2" fill="' + GLASS + '"/><path d="M366 140 V166" stroke="#8a6a2a" stroke-width="1.6"/>';
  s += '<rect x="356" y="92" width="32" height="10" rx="2" fill="#1d1d24"/><text x="372" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="8" fill="#ffd23f">28</text>';
  s += '<circle cx="390" cy="178" r="4.2" fill="#fff4b0" stroke="#b9c2cc" stroke-width="1.5"/><rect x="390" y="186" width="9" height="6" rx="2" fill="#555"/><rect x="163" y="186" width="9" height="6" rx="2" fill="#555"/>';
  s += '<text x="262" y="168" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="10" fill="#8a6a2a">5 6 0</text>';
  return s + vFlag(eq, 176, 98);
};
function stBuddyPt(id) {
  if (id === "galo") return '<g transform="translate(124 150) scale(1.4)"><path d="M28 18 Q44 4 40 -6 Q50 10 40 28 Z" fill="#1d1d24"/><path d="M30 16 Q40 6 38 -2" stroke="#d7263d" stroke-width="2" fill="none"/><path d="M33 21 Q45 12 45 2" stroke="#2557d6" stroke-width="2" fill="none"/><path d="M35 25 Q47 20 48 11" stroke="#f4c430" stroke-width="2" fill="none"/><path d="M6 22 Q4 41 20 43 Q37 43 37 26 Q35 16 22 16 Q14 16 13 8 Z" fill="#1d1d24"/><circle cx="11" cy="7" r="6.4" fill="#1d1d24"/><path d="M6 2 Q7 -5 10 -1 Q12 -6 14.5 0 Q17 -3 17 3 Z" fill="#d7263d"/><path d="M7 11 Q5.5 16 9 16 Q10.5 13 9 10 Z" fill="#d7263d"/><path d="M5 5.5 L-0.5 8 L5 9.5 Z" fill="#f4c430"/><circle cx="9.6" cy="5.6" r="1.4" fill="#fff"/><circle cx="9.4" cy="5.7" r=".6" fill="#1d1d24"/><path d="M21.0 30.9 L17.1 27.0 Q17.1 23.8 19.1 23.8 Q21.0 23.8 21.0 25.7 Q21.0 23.8 22.9 23.8 Q24.9 23.8 24.9 27.0 Z" fill="#d7263d"/><path d="M29.0 36.3 L25.7 33.0 Q25.7 30.2 27.4 30.2 Q29.0 30.2 29.0 31.9 Q29.0 30.2 30.6 30.2 Q32.3 30.2 32.3 33.0 Z" fill="#f4c430"/><path d="M15.0 38.0 L12.0 35.0 Q12.0 32.5 13.5 32.5 Q15.0 32.5 15.0 34.0 Q15.0 32.5 16.5 32.5 Q18.0 32.5 18.0 35.0 Z" fill="#ffffff"/><circle cx="24" cy="37" r="1.3" fill="#2557d6"/><circle cx="30" cy="25" r="1.2" fill="#ffffff"/><circle cx="12" cy="27" r="1.2" fill="#f4c430"/><path d="M17 42 V50 M25 42 V50 M13 50 H20 M21 50 H28" stroke="#f4c430" stroke-width="2.2" stroke-linecap="round"/></g>';
  if (id === "iblynx") return '<g transform="translate(120 170)"><path d="M52 44 Q63 40 62 31" stroke="#c9a776" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M61.5 33 Q62.5 30 62 28" stroke="#1f1a17" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M10 52 Q4 26 22 17 Q42 10 52 26 Q59 40 55 52 Z" fill="#c9a776"/><circle cx="38" cy="27" r="2.6" fill="#3a2a1c"/><circle cx="46" cy="33" r="2.4" fill="#3a2a1c"/><circle cx="34" cy="38" r="2.6" fill="#3a2a1c"/><circle cx="44" cy="44" r="2.4" fill="#3a2a1c"/><circle cx="52" cy="40" r="2.0" fill="#3a2a1c"/><circle cx="28" cy="30" r="2.0" fill="#3a2a1c"/><circle cx="14" cy="38" r="2.2" fill="#3a2a1c"/><circle cx="40" cy="49" r="2.0" fill="#3a2a1c"/><circle cx="24" cy="45" r="2.0" fill="#3a2a1c"/><rect x="15" y="36" width="8" height="17" rx="3.5" fill="#d6b88a"/><rect x="27" y="36" width="8" height="17" rx="3.5" fill="#d6b88a"/><circle cx="18" cy="49" r="1.6" fill="#3a2a1c"/><circle cx="31" cy="46" r="1.6" fill="#3a2a1c"/><path d="M13 4 L10 -13 L21 0 Z M35 4 L38 -13 L27 0 Z" fill="#c9a776"/><path d="M10 -13 L8 -22 M38 -13 L40 -22" stroke="#1f1a17" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="12" r="12.5" fill="#cfae7e"/><path d="M11 12 Q2 30 9 34 L15 26 Q24 33 33 26 L39 34 Q46 30 37 12 Q37 22 24 22 Q11 22 11 12 Z" fill="#efe3cf"/><path d="M10 20 L6 30 M13 23 L10 32 M38 20 L42 30 M35 23 L38 32" stroke="#3a2a1c" stroke-width="1.3"/><ellipse cx="19" cy="10" rx="2.8" ry="2.4" fill="#d9c25a"/><ellipse cx="29" cy="10" rx="2.8" ry="2.4" fill="#d9c25a"/><ellipse cx="19" cy="10" rx="1" ry="2" fill="#1f1a17"/><ellipse cx="29" cy="10" rx="1" ry="2" fill="#1f1a17"/><path d="M15 6 L22 7.5 M33 6 L26 7.5" stroke="#3a2a1c" stroke-width="1.2"/><path d="M22 15 H26 L24 17.5 Z" fill="#7a3a2a"/><path d="M24 17.5 V19 M24 19 Q21 21 19.5 19.5 M24 19 Q27 21 28.5 19.5" stroke="#5a3a2a" stroke-width="1" fill="none"/></g>';
  if (id === "waterdog") return '<g transform="translate(118 168)"><path d="M48 40 Q60 30 58 18" stroke="#1d1d24" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="58" cy="16" r="5" fill="#1d1d24"/><ellipse cx="28" cy="38" rx="21" ry="17" fill="#1d1d24"/><circle cx="12" cy="28" r="4.2" fill="#1d1d24"/><circle cx="10.8" cy="26.8" r="1.4" fill="#3a3a46"/><circle cx="20" cy="24" r="4.2" fill="#1d1d24"/><circle cx="18.8" cy="22.8" r="1.4" fill="#3a3a46"/><circle cx="30" cy="24" r="4.2" fill="#1d1d24"/><circle cx="28.8" cy="22.8" r="1.4" fill="#3a3a46"/><circle cx="40" cy="28" r="4.2" fill="#1d1d24"/><circle cx="38.8" cy="26.8" r="1.4" fill="#3a3a46"/><circle cx="44" cy="36" r="4.2" fill="#1d1d24"/><circle cx="42.8" cy="34.8" r="1.4" fill="#3a3a46"/><circle cx="10" cy="38" r="4.2" fill="#1d1d24"/><circle cx="8.8" cy="36.8" r="1.4" fill="#3a3a46"/><circle cx="16" cy="46" r="4.2" fill="#1d1d24"/><circle cx="14.8" cy="44.8" r="1.4" fill="#3a3a46"/><circle cx="26" cy="48" r="4.2" fill="#1d1d24"/><circle cx="24.8" cy="46.8" r="1.4" fill="#3a3a46"/><circle cx="38" cy="46" r="4.2" fill="#1d1d24"/><circle cx="36.8" cy="44.8" r="1.4" fill="#3a3a46"/><circle cx="46" cy="44" r="4.2" fill="#1d1d24"/><circle cx="44.8" cy="42.8" r="1.4" fill="#3a3a46"/><circle cx="34" cy="34" r="4.2" fill="#1d1d24"/><circle cx="32.8" cy="32.8" r="1.4" fill="#3a3a46"/><circle cx="22" cy="34" r="4.2" fill="#1d1d24"/><circle cx="20.8" cy="32.8" r="1.4" fill="#3a3a46"/><path d="M20 40 Q28 50 36 40 Q34 52 28 54 Q22 52 20 40 Z" fill="#f4f1ea"/><rect x="14" y="44" width="9" height="12" rx="4" fill="#1d1d24"/><rect x="33" y="44" width="9" height="12" rx="4" fill="#1d1d24"/><ellipse cx="18" cy="56" rx="6" ry="2.6" fill="#f4f1ea"/><ellipse cx="38" cy="56" rx="6" ry="2.6" fill="#f4f1ea"/><path d="M10 6 Q2 12 6 26 Q12 24 14 14 Z M42 6 Q50 12 46 26 Q40 24 38 14 Z" fill="#1d1d24"/><circle cx="26" cy="12" r="13" fill="#1d1d24"/><circle cx="18" cy="2" r="3.4" fill="#2a2a34"/><circle cx="24" cy="0" r="3.4" fill="#2a2a34"/><circle cx="30" cy="0" r="3.4" fill="#2a2a34"/><circle cx="35" cy="3" r="3.4" fill="#2a2a34"/><circle cx="21" cy="-3" r="3.4" fill="#2a2a34"/><circle cx="28" cy="-4" r="3.4" fill="#2a2a34"/><ellipse cx="26" cy="18" rx="7" ry="5.4" fill="#2a2a34"/><ellipse cx="26" cy="15" rx="3" ry="2.2" fill="#0f0f12"/><path d="M24 21 Q26 28 28 21 Z" fill="#e8708a"/><circle cx="20" cy="9" r="2" fill="#5a3a22"/><circle cx="32" cy="9" r="2" fill="#5a3a22"/><circle cx="20.5" cy="8.4" r=".6" fill="#fff"/><circle cx="32.5" cy="8.4" r=".6" fill="#fff"/></g>';
  return "";
}
function stBgPt(id) {
  const tiles = '<defs><pattern id="stAzulS" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff"/><circle cx="5" cy="5" r="2" fill="#2b59a8"/><path d="M0 0 H10 V10" fill="none" stroke="#2b59a8" stroke-width=".8"/></pattern></defs>';
  if (id === "lisbon") {
    let s = tiles + '<rect width="400" height="240" fill="#a9dcf5"/><circle cx="196" cy="26" r="13" fill="#fff3b0"/>';
    const houses = [[-4, 96, 56, "#f4c430"], [52, 84, 48, "#e9837a"], [100, 92, 46, "#7fb6e0"], [146, 72, 54, "#f7f1e3"], [200, 60, 50, "#f4c430"], [250, 50, 52, "#e9837a"], [302, 40, 48, "#7fb6e0"], [350, 30, 54, "#f7f1e3"]];
    houses.forEach(([x, y, w, c], i) => {
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (222 - y) + '" fill="' + c + '"/>';
      if (i % 2) s += '<rect x="' + x + '" y="' + (y + 2) + '" width="' + w + '" height="' + (220 - y) + '" fill="url(#stAzulS)" opacity=".45"/>';
      s += '<path d="M' + (x - 3) + ' ' + y + ' L' + (x + w / 2) + ' ' + (y - 12) + ' L' + (x + w + 3) + ' ' + y + ' Z" fill="#b5532e"/>';
      for (let wy = y + 10; wy < 196; wy += 22) for (let wx = x + 8; wx < x + w - 10; wx += 16) s += '<rect x="' + wx + '" y="' + wy + '" width="8" height="12" rx="1.5" fill="#3a4a5c"/><path d="M' + (wx - 1.5) + ' ' + (wy + 12) + ' h11" stroke="#fff" stroke-width="1.5"/>';
    });
    s += '<path d="M0 30 Q200 42 400 24" stroke="#3a3a44" stroke-width="1.2" fill="none"/>';
    s += '<rect y="204" width="400" height="18" fill="#f2efe8"/>';
    let w = ""; for (let x = 0; x < 400; x += 40) w += 'M' + x + ' 213 q10 -6 20 0 t20 0 ';
    s += '<path d="' + w + '" stroke="#2b2b33" stroke-width="2.2" fill="none"/>';
    s += '<rect y="222" width="400" height="18" fill="#8a8f94"/><path d="M0 223 H400" stroke="rgba(0,0,0,.18)" stroke-width="2"/><path d="M0 230 H400 M0 235 H400" stroke="#c4cad0" stroke-width="1.5"/>';
    return s;
  }
  if (id === "algarve") {
    let s = '<rect width="400" height="240" fill="#8fd3f4"/><circle cx="330" cy="34" r="16" fill="#ffe58a"/>';
    s += '<rect y="118" width="400" height="84" fill="#1f8fc4"/><path d="M0 126 Q50 120 100 126 T200 126 T300 126 T400 126" stroke="#cfeefa" stroke-width="2" fill="none" opacity=".7"/>';
    s += '<path d="M0 60 Q22 50 46 58 L58 72 Q72 64 86 72 L96 200 H0 Z" fill="#d9993f"/><path d="M0 60 Q22 50 46 58 L58 72 Q72 64 86 72" stroke="#6f9a3a" stroke-width="5" fill="none"/>';
    s += '<path d="M150 200 L157 96 Q172 84 188 92 L192 120 Q202 110 214 118 L218 200 Z" fill="#cf8a34"/><path d="M168 200 Q183 146 199 200 Z" fill="#1f8fc4"/><path d="M157 96 Q172 84 188 92" stroke="#6f9a3a" stroke-width="4" fill="none"/>';
    s += '<path d="M248 200 L255 106 Q268 96 281 104 L285 200 Z" fill="#d9993f"/><path d="M330 200 L336 88 Q357 72 381 82 L400 90 V200 Z" fill="#cf8a34"/><path d="M336 88 Q357 72 381 82 L400 90" stroke="#6f9a3a" stroke-width="5" fill="none"/>';
    s += '<path d="M8 100 H80 M14 140 H88 M160 130 H210 M156 160 H212 M254 140 H282 M338 120 H400 M336 156 H400" stroke="#b8742a" stroke-width="2" opacity=".6"/>';
    s += '<path d="M0 194 Q200 182 400 196 V240 H0 Z" fill="#f2dfb0"/><rect y="222" width="400" height="18" fill="#e6cf98"/><path d="M0 223 H400" stroke="rgba(0,0,0,.12)" stroke-width="2"/>';
    return s;
  }
  if (id === "belem") {
    let s = '<rect width="400" height="240" fill="url(#stSunset)"/><circle cx="320" cy="112" r="22" fill="#ffd58a"/>';
    s += '<rect y="140" width="400" height="82" fill="#3c5e8f"/>';
    [[40, 156, 60], [120, 170, 50], [300, 150, 70], [340, 176, 40]].forEach(([x, y, w]) => { s += '<path d="M' + x + ' ' + y + ' h' + w + '" stroke="#ffcf8a" stroke-width="3" opacity=".5" stroke-linecap="round"/>'; });
    s += '<rect x="186" y="110" width="88" height="42" fill="#efe6d2"/><rect x="204" y="48" width="52" height="64" fill="#f4ecdb"/><rect x="214" y="24" width="32" height="26" fill="#f4ecdb"/>';
    let c = ""; for (let x = 186; x < 274; x += 8) c += '<rect x="' + x + '" y="104" width="5" height="7" fill="#efe6d2"/>';
    for (let x = 204; x < 256; x += 7) c += '<rect x="' + x + '" y="43" width="4" height="6" fill="#f4ecdb"/>';
    for (let x = 214; x < 246; x += 6) c += '<rect x="' + x + '" y="19" width="3.5" height="5" fill="#f4ecdb"/>';
    s += c;
    [[186, 104], [270, 104], [204, 44], [252, 44]].forEach(([x, y]) => { s += '<rect x="' + (x - 3) + '" y="' + (y - 6) + '" width="10" height="12" fill="#f4ecdb"/><path d="M' + (x - 4) + ' ' + (y - 6) + ' Q' + (x + 2) + ' ' + (y - 14) + ' ' + (x + 8) + ' ' + (y - 6) + ' Z" fill="#d9cdb2"/>'; });
    s += '<path d="M222 70 Q230 60 238 70 V88 H222 Z M208 120 Q214 114 220 120 V134 H208 Z M240 120 Q246 114 252 120 V134 H240 Z M224 32 Q230 27 236 32 V42 H224 Z" fill="#6a5a44"/>';
    s += '<rect x="218" y="92" width="24" height="5" fill="#d9cdb2"/><path d="M186 152 H274" stroke="#c9bc9e" stroke-width="3"/>';
    s += '<rect y="204" width="400" height="18" fill="#cbb994"/><rect y="222" width="400" height="18" fill="#8a8f94"/><path d="M0 223 H400" stroke="rgba(0,0,0,.18)" stroke-width="2"/>';
    return s;
  }
  return "";
}
const PT_BICA = '<rect x="100" y="166" width="54" height="6" rx="1" fill="#b5835a"/><path d="M104 172 V222 M150 172 V222" stroke="#8a5a32" stroke-width="4"/><ellipse cx="125" cy="164" rx="13" ry="3.2" fill="#fff" stroke="#c9c9d3" stroke-width="1.2"/><path d="M117 150 H133 V159 Q133 164 125 164 Q117 164 117 159 Z" fill="#fff" stroke="#c9c9d3" stroke-width="1.2"/><path d="M133 152 Q139 153 138 157 Q137 160 133 160" stroke="#c9c9d3" stroke-width="1.6" fill="none"/><ellipse cx="125" cy="150.6" rx="7.4" ry="1.5" fill="#5a3518"/><path d="M121 146 q-3 -5 1 -9 M128 146 q-3 -5 1 -9" stroke="#c9c9d3" stroke-width="1.4" fill="none" stroke-linecap="round"/><rect x="139" y="160" width="9" height="5" rx="1" fill="#f4f1ea" stroke="#d9a514" stroke-width=".8"/>';
const PT_PASTEIS = '<ellipse cx="54" cy="176" rx="42" ry="8" fill="#f7f9fc" stroke="#b9b2a2" stroke-width="2"/><path d="M18 176 Q54 186 90 176" stroke="#2b59a8" stroke-width="2" fill="none" stroke-dasharray="4 3"/><path d="M54 184 V220 M40 220 H68" stroke="#6b6458" stroke-width="5" stroke-linecap="round"/><rect x="22" y="166" width="64" height="6" rx="3" fill="#c0c6cc"/><ellipse cx="32" cy="166" rx="6.4" ry="2.8" fill="#b97a34"/><ellipse cx="32" cy="165.4" rx="4.8" ry="2" fill="#f3c74c"/><ellipse cx="31.0" cy="165.1" rx="1.8" ry=".9" fill="#8a4a1c"/><ellipse cx="46" cy="166" rx="6.4" ry="2.8" fill="#b97a34"/><ellipse cx="46" cy="165.4" rx="4.8" ry="2" fill="#f3c74c"/><ellipse cx="45.0" cy="165.1" rx="1.8" ry=".9" fill="#8a4a1c"/><ellipse cx="60" cy="166" rx="6.4" ry="2.8" fill="#b97a34"/><ellipse cx="60" cy="165.4" rx="4.8" ry="2" fill="#f3c74c"/><ellipse cx="59.0" cy="165.1" rx="1.8" ry=".9" fill="#8a4a1c"/><ellipse cx="74" cy="166" rx="6.4" ry="2.8" fill="#b97a34"/><ellipse cx="74" cy="165.4" rx="4.8" ry="2" fill="#f3c74c"/><ellipse cx="73.0" cy="165.1" rx="1.8" ry=".9" fill="#8a4a1c"/><ellipse cx="39" cy="162" rx="6.4" ry="2.8" fill="#b97a34"/><ellipse cx="39" cy="161.4" rx="4.8" ry="2" fill="#f3c74c"/><ellipse cx="38.0" cy="161.1" rx="1.8" ry=".9" fill="#8a4a1c"/><ellipse cx="53" cy="162" rx="6.4" ry="2.8" fill="#b97a34"/><ellipse cx="53" cy="161.4" rx="4.8" ry="2" fill="#f3c74c"/><ellipse cx="52.0" cy="161.1" rx="1.8" ry=".9" fill="#8a4a1c"/><ellipse cx="67" cy="162" rx="6.4" ry="2.8" fill="#b97a34"/><ellipse cx="67" cy="161.4" rx="4.8" ry="2" fill="#f3c74c"/><ellipse cx="66.0" cy="161.1" rx="1.8" ry=".9" fill="#8a4a1c"/>';
const PT_DOOR = '<defs><pattern id="stAzulD" width="20" height="20" patternUnits="userSpaceOnUse"><g transform="scale(1.11111)"><rect width="18" height="18" fill="#f7f9fc"/><path d="M0 0 H18 V18" fill="none" stroke="#2b59a8" stroke-width="1"/><circle cx="9" cy="9" r="3" fill="#2b59a8"/><path d="M9 1.5 L11 6 L9 4.6 L7 6 Z M9 16.5 L11 12 L9 13.4 L7 12 Z M1.5 9 L6 7 L4.6 9 L6 11 Z M16.5 9 L12 7 L13.4 9 L12 11 Z" fill="#2b59a8"/><path d="M0 0 L3 3 M18 0 L15 3 M0 18 L3 15 M18 18 L15 15" stroke="#2b59a8" stroke-width="1.2"/></g></pattern></defs><rect x="150" y="26" width="250" height="196" fill="url(#stAzulD)"/><path d="M150 27 H400" stroke="#2b59a8" stroke-width="4"/><path d="M152 26 V222 M398 26 V222" stroke="#2b59a8" stroke-width="3"/>';

/* ---------- Egypt ---------- */
ST_FLAGS.egypt = () => '<rect width="60" height="12" fill="#ce1126"/><rect y="12" width="60" height="12" fill="#fff"/><rect y="24" width="60" height="12" fill="#111111"/><path d="M30 11.4 Q31.6 11.4 31.6 13 L33 13.6 L31.4 14.2 L31.6 15.4 Q36 14 39 11 Q39 16 35 19.4 L33.6 19.6 L34.2 23.6 L30 25 L25.8 23.6 L26.4 19.6 L25 19.4 Q21 16 21 11 Q24 14 28.4 15.4 L28.6 13 Q28.6 11.4 30 11.4 Z" fill="#d9a514" stroke="#9a6f0a" stroke-width=".5"/><rect x="28.2" y="16.8" width="3.6" height="4.6" rx=".6" fill="#fff" stroke="#9a6f0a" stroke-width=".5"/><path d="M28.2 18.4 H31.8" stroke="#ce1126" stroke-width="1"/><path d="M28.2 20 H31.8" stroke="#111111" stroke-width="1"/>';
ST_ITEMS.push(
  { id: "flag_egypt", slot: "flag", name: "Egypt", price: 60, flag: "egypt" },
  { id: "nemes", slot: "hat", name: "Pharaoh's nemes", price: 300, svg: '<defs><pattern id="stNemesP" width="10" height="11" patternUnits="userSpaceOnUse"><rect width="10" height="11" fill="#f0c43a"/><rect y="5.5" width="10" height="5.5" fill="#22409a"/></pattern><pattern id="stNemesV" width="11" height="10" patternUnits="userSpaceOnUse"><rect width="11" height="10" fill="#f0c43a"/><rect x="5.5" width="5.5" height="10" fill="#22409a"/></pattern></defs><path d="M38 52 L58 60 Q52 120 64 196 L26 212 Q28 130 38 52 Z" fill="url(#stNemesP)" stroke="#9a6f0a" stroke-width="2"/><path d="M162 52 L142 60 Q148 120 136 196 L174 212 Q172 130 162 52 Z" fill="url(#stNemesP)" stroke="#9a6f0a" stroke-width="2"/><path d="M30 64 Q26 -18 100 -20 Q174 -18 170 64 L158 54 Q100 40 42 54 Z" fill="url(#stNemesV)" stroke="#9a6f0a" stroke-width="2"/><path d="M38 54 Q100 38 162 54" stroke="#f6d25a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M38 54 Q100 38 162 54" stroke="#9a6f0a" stroke-width="1.2" fill="none"/><path d="M100 44 Q92 34 96 24 Q100 16 104 24 Q108 34 100 44 Z" fill="#f6d25a" stroke="#9a6f0a" stroke-width="1.6"/><ellipse cx="100" cy="30" rx="2.6" ry="4" fill="#22409a"/><circle cx="100" cy="21" r="3.4" fill="#f6d25a" stroke="#9a6f0a" stroke-width="1.2"/><circle cx="101" cy="20.4" r=".9" fill="#111"/>' },
  { id: "tarboosh", slot: "hat", name: "Tarboosh", price: 100, svg: '<path d="M60 44 L70 -30 Q100 -38 130 -30 L140 44 Q100 34 60 44 Z" fill="#b3142a"/><path d="M70 -30 Q100 -38 130 -30 Q100 -22 70 -30 Z" fill="#8f0f21"/><path d="M66 6 Q70 -24 76 -30" stroke="#d4384e" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/><path d="M60 44 Q100 34 140 44" stroke="#8f0f21" stroke-width="3" fill="none"/><path d="M101 -32 Q128 -34 136 -12" stroke="#111" stroke-width="2.4" fill="none"/><path d="M134 -14 L128 14 M136 -14 L134 16 M138 -14 L140 14 M137 -14 L145 11" stroke="#111" stroke-width="2.2" stroke-linecap="round"/><rect x="131" y="-18" width="10" height="6" rx="2" fill="#111"/>' },
  { id: "usekh", slot: "neck", name: "Golden collar", price: 150, svg: '<path d="M66 204 Q100 230 134 204" stroke="#22409a" stroke-width="9.5" fill="none" stroke-linecap="round"/><path d="M66 204 Q100 230 134 204" stroke="rgba(0,0,0,.25)" stroke-width="1" fill="none" stroke-dasharray="2 3"/><path d="M58 204 Q100 244 142 204" stroke="#f0c43a" stroke-width="9.5" fill="none" stroke-linecap="round"/><path d="M58 204 Q100 244 142 204" stroke="rgba(0,0,0,.25)" stroke-width="1" fill="none" stroke-dasharray="2 3"/><path d="M50 204 Q100 258 150 204" stroke="#27a9a0" stroke-width="9.5" fill="none" stroke-linecap="round"/><path d="M50 204 Q100 258 150 204" stroke="rgba(0,0,0,.25)" stroke-width="1" fill="none" stroke-dasharray="2 3"/><path d="M42 204 Q100 272 158 204" stroke="#c0452a" stroke-width="9.5" fill="none" stroke-linecap="round"/><path d="M42 204 Q100 272 158 204" stroke="rgba(0,0,0,.25)" stroke-width="1" fill="none" stroke-dasharray="2 3"/><path d="M34 204 Q100 286 166 204" stroke="#f0c43a" stroke-width="9.5" fill="none" stroke-linecap="round"/><path d="M34 204 Q100 286 166 204" stroke="rgba(0,0,0,.25)" stroke-width="1" fill="none" stroke-dasharray="2 3"/><path d="M26.0 203.0 q-4 6 0 11 q4 -5 0 -11 Z" fill="#22409a" stroke="#9a6f0a" stroke-width=".8"/><path d="M38.3 217.7 q-4 6 0 11 q4 -5 0 -11 Z" fill="#27a9a0" stroke="#9a6f0a" stroke-width=".8"/><path d="M50.7 229.7 q-4 6 0 11 q4 -5 0 -11 Z" fill="#c0452a" stroke="#9a6f0a" stroke-width=".8"/><path d="M63.0 239.0 q-4 6 0 11 q4 -5 0 -11 Z" fill="#22409a" stroke="#9a6f0a" stroke-width=".8"/><path d="M75.3 245.7 q-4 6 0 11 q4 -5 0 -11 Z" fill="#27a9a0" stroke="#9a6f0a" stroke-width=".8"/><path d="M87.7 249.7 q-4 6 0 11 q4 -5 0 -11 Z" fill="#c0452a" stroke="#9a6f0a" stroke-width=".8"/><path d="M100.0 251.0 q-4 6 0 11 q4 -5 0 -11 Z" fill="#22409a" stroke="#9a6f0a" stroke-width=".8"/><path d="M112.3 249.7 q-4 6 0 11 q4 -5 0 -11 Z" fill="#27a9a0" stroke="#9a6f0a" stroke-width=".8"/><path d="M124.7 245.7 q-4 6 0 11 q4 -5 0 -11 Z" fill="#c0452a" stroke="#9a6f0a" stroke-width=".8"/><path d="M137.0 239.0 q-4 6 0 11 q4 -5 0 -11 Z" fill="#22409a" stroke="#9a6f0a" stroke-width=".8"/><path d="M149.3 229.7 q-4 6 0 11 q4 -5 0 -11 Z" fill="#27a9a0" stroke="#9a6f0a" stroke-width=".8"/><path d="M161.7 217.7 q-4 6 0 11 q4 -5 0 -11 Z" fill="#c0452a" stroke="#9a6f0a" stroke-width=".8"/><path d="M174.0 203.0 q-4 6 0 11 q4 -5 0 -11 Z" fill="#22409a" stroke="#9a6f0a" stroke-width=".8"/>' },
  { id: "mummy", slot: "top", name: "Mummy wraps", price: 150, svg: () => stSleeves("#efe4c8", true) + stTorso("#efe4c8", CREW) + '<g clip-path="url(#stHawClip)"><path d="M30 206 L170 220" stroke="#d8caa4" stroke-width="3"/><path d="M30 222 L170 212" stroke="#cdbd94" stroke-width="2.4"/><path d="M30 238 L170 250" stroke="#d8caa4" stroke-width="3"/><path d="M30 254 L170 246" stroke="#cdbd94" stroke-width="2.4"/><path d="M30 270 L170 284" stroke="#d8caa4" stroke-width="3"/><path d="M30 288 L170 276" stroke="#cdbd94" stroke-width="2.4"/><path d="M30 304 L170 314" stroke="#d8caa4" stroke-width="3"/><path d="M30 318 L170 312" stroke="#cdbd94" stroke-width="2.4"/></g>' + '<path d="M44 240 L30 248 M48 262 L32 270 M156 240 L170 248 M152 262 L168 270 M40 284 L28 290 M160 284 L172 290" stroke="#cdbd94" stroke-width="2.4"/><path d="M126 300 Q132 330 124 352 L134 352 Q140 326 134 300 Z" fill="#e8dbb8" stroke="#cdbd94" stroke-width="1.2"/>' },
  { id: "ankh", slot: "hand", name: "Ankh", price: 80, svg: '<ellipse cx="167" cy="232" rx="11" ry="15" fill="none" stroke="url(#stGold)" stroke-width="7"/><ellipse cx="167" cy="232" rx="11" ry="15" fill="none" stroke="#9a6f0a" stroke-width="1"/><path d="M146 252 H188 M167 248 V318" stroke="url(#stGold)" stroke-width="8" stroke-linecap="round"/><path d="M146 252 H188" stroke="#9a6f0a" stroke-width="1" opacity=".6"/>' },
  { id: "papyrus", slot: "hand", name: "Papyrus scroll", price: 70, svg: '<g transform="translate(150 230) rotate(8)"><rect x="0" y="0" width="46" height="64" fill="#efdca6"/><path d="M0 0 H46 M0 64 H46" stroke="#c9a55e" stroke-width="1"/><path d="M4 0 V64" stroke="#e2c98c" stroke-width=".6"/><path d="M9 0 V64" stroke="#e2c98c" stroke-width=".6"/><path d="M14 0 V64" stroke="#e2c98c" stroke-width=".6"/><path d="M19 0 V64" stroke="#e2c98c" stroke-width=".6"/><path d="M24 0 V64" stroke="#e2c98c" stroke-width=".6"/><path d="M29 0 V64" stroke="#e2c98c" stroke-width=".6"/><path d="M34 0 V64" stroke="#e2c98c" stroke-width=".6"/><path d="M39 0 V64" stroke="#e2c98c" stroke-width=".6"/><path d="M44 0 V64" stroke="#e2c98c" stroke-width=".6"/><g transform="translate(4 6) scale(0.9)"><path d="M0 6 Q10 -1 20 6 Q10 10 0 6 Z" fill="none" stroke="#3a2a1c" stroke-width="1.6"/><circle cx="10" cy="5.6" r="2.4" fill="#3a2a1c"/><path d="M1 2.4 Q10 -3.6 19 2" stroke="#3a2a1c" stroke-width="1.6" fill="none"/><path d="M8.6 9 L6.6 15 M12 9 Q16.5 13.5 13.4 15.6 Q11.4 16.6 11.4 14.6" stroke="#3a2a1c" stroke-width="1.4" fill="none"/></g><g transform="translate(30 4) scale(0.9)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#3a2a1c" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#3a2a1c" stroke-width="1.7"/></g><g transform="translate(5 25) scale(1)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#3a2a1c"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#3a2a1c" stroke-width="1.1"/></g><g transform="translate(24 30) scale(1)"><path d="M0 5 l2 -3 2 3 2 -3 2 3 2 -3 2 3 2 -3 2 3" stroke="#22409a" stroke-width="1.4" fill="none" stroke-linejoin="round"/></g><g transform="translate(8 44) scale(0.9)"><path d="M3 16 V5 Q3 0 7 1 Q4.6 3 5.4 6 V16 Z" fill="#3a2a1c"/></g><g transform="translate(22 45) scale(1)"><circle cx="5" cy="5" r="4.4" fill="none" stroke="#c0452a" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="#c0452a"/></g><g transform="translate(34 52) scale(0.9)"><path d="M0 6 Q5 0 10 6 Z" fill="#3a2a1c"/></g><rect x="-4" y="-6" width="54" height="9" rx="4.5" fill="#d9bf7e" stroke="#a6823e" stroke-width="1.2"/><rect x="-4" y="61" width="54" height="9" rx="4.5" fill="#d9bf7e" stroke="#a6823e" stroke-width="1.2"/></g>' },
  { id: "camel", slot: "vehicle", role: "para", name: "Camel ambulance", price: 450 },
  { id: "mizmar", slot: "horn", role: "para", name: "Mizmar tune", price: 100 },
  { id: "hieroglyphs", slot: "decal", role: "para", name: "Hieroglyph stickers", price: 80 },
  { id: "emau", slot: "buddy", name: "Egyptian Mau", price: 300 },
  { id: "ibis", slot: "buddy", name: "Sacred ibis", price: 250 },
  { id: "scarab", slot: "buddy", name: "Scarab beetle", price: 200 },
  { id: "giza", slot: "bg", role: "para", name: "Pyramids of Giza", price: 250 },
  { id: "nile", slot: "bg", role: "para", name: "Felucca on the Nile", price: 250 },
  { id: "karnak", slot: "bg", role: "para", name: "Karnak Temple", price: 250 },
  { id: "door_hiero", slot: "sdoor", name: "Hieroglyph garage door", price: 150 },
  { id: "shai", slot: "scoffee", name: "Mint tea", price: 80 },
  { id: "sphinx", slot: "slounge", name: "Mini Sphinx", price: 200 },
  { id: "title_yalla", slot: "title", name: "Yalla!", price: 150, col: "#ce1126" },
  { id: "title_mabrouk", slot: "title", name: "Mabrouk!", price: 150, col: "#b8860b" }
);
ST_VEH.camel = eq => {
  let s = stGlow(eq, 282, 104);
  // far legs
  s += '<path d="M232 172 L228 196 L232 218 M318 170 L322 196 L318 218" stroke="#b98447" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<ellipse cx="234" cy="219" rx="7" ry="3.5" fill="#6b4a2a"/><ellipse cx="320" cy="219" rx="7" ry="3.5" fill="#6b4a2a"/>';
  // tail
  s += '<path d="M206 138 Q196 154 200 176" stroke="#b98447" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M200 172 l-3 10 M200 172 l2 10 M200 172 l6 8" stroke="#6b4a2a" stroke-width="2" stroke-linecap="round"/>';
  // body and hump
  s += '<path d="M204 148 Q200 118 228 114 Q242 66 270 72 Q296 66 306 112 Q332 114 338 138 Q340 172 304 178 L232 178 Q206 174 204 148 Z" fill="#d6a467"/>';
  s += '<path d="M228 114 Q242 66 270 72 Q296 66 306 112" stroke="#c38f52" stroke-width="3" fill="none"/>';
  // neck and head
  s += '<path d="M318 140 Q342 136 348 108 Q352 84 366 80 L378 96 Q364 102 362 120 Q356 152 330 160 Z" fill="#d6a467"/>';
  s += '<path d="M358 78 Q378 70 392 84 Q396 92 392 100 Q384 104 372 100 Q362 96 358 88 Z" fill="#d6a467"/>';
  s += '<path d="M362 76 L358 66 L368 74 Z" fill="#c38f52"/><circle cx="374" cy="82" r="2.4" fill="#2b1d12"/><path d="M370 79 q4 -3 8 0" stroke="#2b1d12" stroke-width="1.2" fill="none"/>';
  s += '<path d="M388 90 q3 1 3 4" stroke="#6b4a2a" stroke-width="1.6" fill="none"/><path d="M380 99 Q386 102 392 99" stroke="#6b4a2a" stroke-width="1.6" fill="none"/>';
  // bridle with pompoms
  s += '<path d="M364 86 Q376 90 385 87 M385 84 Q389 93 385 101" stroke="#c8253a" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  [[352, 104], [348, 118], [346, 132]].forEach(([x, y], i) => { s += '<circle cx="' + x + '" cy="' + y + '" r="3.6" fill="' + ["#c8253a", "#f6c90e", "#27a9a0"][i] + '"/>'; });
  // near legs
  s += '<path d="M244 174 L240 198 L246 218 M306 172 L312 198 L306 218" stroke="#c99654" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<ellipse cx="247" cy="220" rx="8" ry="3.6" fill="#6b4a2a"/><ellipse cx="307" cy="220" rx="8" ry="3.6" fill="#6b4a2a"/>';
  // the medic saddle cloth with a red cross
  s += '<path d="M230 102 Q268 84 304 102 L312 160 Q268 172 224 160 Z" fill="#fff" stroke="#c8253a" stroke-width="4"/>';
  s += '<path d="M226 152 Q268 164 310 152" stroke="#27a9a0" stroke-width="5" fill="none"/>';
  [232, 246, 260, 274, 288, 302].forEach(x => { s += '<path d="M' + x + ' 163 v8" stroke="#f6c90e" stroke-width="3" stroke-linecap="round"/>'; });
  s += '<path d="M268 112 V140 M254 126 H282" stroke="#e03a2f" stroke-width="9"/>';
  // saddle bag
  s += '<rect x="292" y="128" width="26" height="22" rx="4" fill="#2557d6" stroke="#18408f" stroke-width="2"/><path d="M305 133 v12 M299 139 h12" stroke="#fff" stroke-width="3"/>';
  return s + vFlag(eq, 238, 106);
};
function stBuddyEg(id) {
  if (id === "emau") return '<g transform="translate(124 166)"><path class="st-tail" d="M40 54 Q60 52 58 34 Q57 26 52 26" stroke="#b9bec8" stroke-width="5.4" stroke-linecap="round" fill="none"/><path d="M54 42 l5 -2 M56 34 l5 0" stroke="#4a4e58" stroke-width="2.2"/><path d="M8 56 Q4 32 16 26 Q30 20 40 30 Q46 42 42 56 Z" fill="#c9ced8"/><ellipse cx="14" cy="34" rx="2.4" ry="1.8" fill="#4a4e58"/><ellipse cx="22" cy="30" rx="2.4" ry="1.8" fill="#4a4e58"/><ellipse cx="30" cy="34" rx="2.4" ry="1.8" fill="#4a4e58"/><ellipse cx="18" cy="42" rx="2.4" ry="1.8" fill="#4a4e58"/><ellipse cx="28" cy="42" rx="2.4" ry="1.8" fill="#4a4e58"/><ellipse cx="36" cy="40" rx="2.4" ry="1.8" fill="#4a4e58"/><ellipse cx="12" cy="46" rx="2.4" ry="1.8" fill="#4a4e58"/><ellipse cx="24" cy="50" rx="2.4" ry="1.8" fill="#4a4e58"/><ellipse cx="34" cy="48" rx="2.4" ry="1.8" fill="#4a4e58"/><rect x="14" y="44" width="7" height="13" rx="3" fill="#d9dde4"/><rect x="28" y="44" width="7" height="13" rx="3" fill="#d9dde4"/><path d="M8 4 L6 -12 L18 -1 Z M38 4 L40 -12 L28 -1 Z" fill="#c9ced8"/><path d="M9 1 L8 -7 L14 -1 Z M37 1 L38 -7 L32 -1 Z" fill="#e8a3ae"/><circle cx="23" cy="10" r="15" fill="#d3d8e0"/><path d="M18 -3 L20 4 M23 -4 V4 M28 -3 L26 4 M10 8 q3 2 6 1 M36 8 q-3 2 -6 1" stroke="#4a4e58" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="17" cy="11" rx="3.6" ry="3.2" fill="#8fd16a"/><ellipse cx="29" cy="11" rx="3.6" ry="3.2" fill="#8fd16a"/><ellipse cx="17" cy="11" rx="1.1" ry="2.6" fill="#111"/><ellipse cx="29" cy="11" rx="1.1" ry="2.6" fill="#111"/><path d="M13 13 Q10 16 8 15 M33 13 Q36 16 38 15" stroke="#4a4e58" stroke-width="1.2" fill="none"/><path d="M21 16 H25 L23 18.4 Z" fill="#d97a8a"/><path d="M23 18.4 Q21 21 19 19.6 M23 18.4 Q25 21 27 19.6" stroke="#4a4e58" stroke-width="1" fill="none"/><path d="M8 18 H0 M8 20 L1 23 M38 18 H46 M38 20 L45 23" stroke="#8a8f99" stroke-width=".8"/><circle cx="39" cy="-1" r="2.4" fill="none" stroke="#d9a514" stroke-width="1.4"/><path d="M12 26 Q23 32 34 26" stroke="#22409a" stroke-width="3" fill="none"/><circle cx="23" cy="31" r="2.6" fill="#d9a514"/></g>';
  if (id === "ibis") return '<g transform="translate(122 140)"><path d="M26 66 L24 86 M34 66 L36 86 M20 86 H28 M32 86 H40" stroke="#3a3a44" stroke-width="2.4" stroke-linecap="round"/><path d="M8 50 Q6 34 24 30 Q44 28 50 44 Q52 58 40 66 Q24 72 14 64 Z" fill="#fbfbf6"/><path d="M8 50 Q-2 56 0 66 Q8 62 14 64 Q6 58 8 50 Z" fill="#1d1d24"/><path d="M4 60 Q0 68 4 72 M8 62 Q6 70 10 72" stroke="#1d1d24" stroke-width="2" fill="none"/><path d="M38 36 Q48 30 46 14 Q44 2 52 0 L58 6 Q50 8 52 18 Q54 32 44 42 Z" fill="#1d1d24"/><path d="M56 4 Q66 8 70 20 Q72 30 68 38" stroke="#1d1d24" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="53" cy="4" r="1.3" fill="#fff"/><path d="M20 40 Q32 36 42 44" stroke="#e8e6dc" stroke-width="2" fill="none"/></g>';
  if (id === "scarab") return '<g transform="translate(118 178)"><circle cx="62" cy="26" r="15" fill="#f2b632" stroke="#c47a12" stroke-width="2"/><path d="M52 20 Q62 14 70 22" stroke="#fff3b0" stroke-width="2.4" fill="none" opacity=".8"/><path d="M10 28 L2 22 M10 36 L0 38 M16 42 L10 50 M34 20 L42 14 M38 30 L48 28 M34 40 L44 48" stroke="#1f2a36" stroke-width="3" stroke-linecap="round"/><ellipse cx="22" cy="32" rx="16" ry="13" fill="#1e5f78"/><path d="M22 19 V45" stroke="#0f3444" stroke-width="2"/><path d="M12 24 Q16 20 20 22 M24 22 Q28 20 32 24" stroke="#7fe0e6" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/><path d="M30 22 Q40 18 42 30 Q40 38 32 36 Z" fill="#164a5e"/><path d="M40 22 Q44 16 46 20 M40 26 Q46 24 46 28" stroke="#1f2a36" stroke-width="1.6" fill="none"/><circle cx="38" cy="26" r="1.6" fill="#fff"/></g>';
  return "";
}
function stBgEg(id) {
  if (id === "giza") return '<rect width="400" height="240" fill="url(#stBeachSky)"/><circle cx="70" cy="40" r="18" fill="#fff1b0"/><path d="M237 196 L312 78 L312 196 Z" fill="#e8c27e"/><path d="M312 78 L387 196 L312 196 Z" fill="#c99a52"/><path d="M242.085 188 H381.915" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M247.169 180 H376.831" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M252.254 172 H371.746" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M257.339 164 H366.661" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M262.424 156 H361.576" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M267.508 148 H356.492" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M272.593 140 H351.407" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M277.678 132 H346.322" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M282.763 124 H341.237" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M287.847 116 H336.153" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M292.932 108 H331.068" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M298.017 100 H325.983" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M303.102 92 H320.898" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M308.186 84 H315.814" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M141 196 L206 98 L206 196 Z" fill="#e3bb74"/><path d="M206 98 L271 196 L206 196 Z" fill="#c4924a"/><path d="M146.306 188 H265.694" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M151.612 180 H260.388" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M156.918 172 H255.082" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M162.224 164 H249.776" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M167.531 156 H244.469" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M172.837 148 H239.163" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M178.143 140 H233.857" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M183.449 132 H228.551" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M188.755 124 H223.245" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M194.061 116 H217.939" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M199.367 108 H212.633" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M83 196 L118 144 L118 196 Z" fill="#e8c27e"/><path d="M118 144 L153 196 L118 196 Z" fill="#c99a52"/><path d="M88.3846 188 H147.615" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M93.7692 180 H142.231" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M99.1538 172 H136.846" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M104.538 164 H131.462" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M109.923 156 H126.077" stroke="rgba(0,0,0,.08)" stroke-width="1"/><path d="M300 78 L312 78 L306 80 Z" fill="#f4dca8"/><path d="M0 186 Q60 176 120 186 T240 184 T400 182 V222 H0 Z" fill="#f0d39a"/><path d="M0 204 Q90 194 180 204 T400 200 V222 H0 Z" fill="#e8c587"/><g transform="translate(22 170)"><path d="M0 26 L0 14 Q2 8 10 8 L40 8 Q46 8 46 14 V26 Z" fill="#d9b06a"/><path d="M34 26 V2 Q34 -8 42 -8 Q50 -8 50 2 V12 L56 14 V26 Z" fill="#d9b06a"/><path d="M36 -2 L34 14 M50 -2 L52 14" stroke="#c49a52" stroke-width="3"/><path d="M38 -6 H48" stroke="#22409a" stroke-width="2"/></g><rect y="222" width="400" height="18" fill="#e2bc7c"/><path d="M0 223 H400" stroke="rgba(0,0,0,.14)" stroke-width="2"/>';
  if (id === "nile") return '<rect width="400" height="240" fill="url(#stSunset)"/><circle cx="292" cy="118" r="22" fill="#ffd58a"/><path d="M0 134 Q100 128 200 134 T400 132 V146 H0 Z" fill="#3e5a2a"/><path d="M40 140 Q38 120 42 100" stroke="#2c3e1c" stroke-width="3" fill="none"/><path d="M42 100 q-7 -4 -14 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M42 100 q-4 -4 -8 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M42 100 q4 -4 8 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M42 100 q7 -4 14 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M70 140 Q68 114 72 88" stroke="#2c3e1c" stroke-width="3" fill="none"/><path d="M72 88 q-7 -4 -14 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M72 88 q-4 -4 -8 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M72 88 q4 -4 8 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M72 88 q7 -4 14 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M330 140 Q328 117 332 94" stroke="#2c3e1c" stroke-width="3" fill="none"/><path d="M332 94 q-7 -4 -14 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M332 94 q-4 -4 -8 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M332 94 q4 -4 8 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M332 94 q7 -4 14 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M362 140 Q360 122 364 104" stroke="#2c3e1c" stroke-width="3" fill="none"/><path d="M364 104 q-7 -4 -14 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M364 104 q-4 -4 -8 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M364 104 q4 -4 8 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M364 104 q7 -4 14 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M120 140 Q118 123 122 106" stroke="#2c3e1c" stroke-width="3" fill="none"/><path d="M122 106 q-7 -4 -14 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M122 106 q-4 -4 -8 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M122 106 q4 -4 8 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M122 106 q7 -4 14 4" stroke="#2c3e1c" stroke-width="3" fill="none" stroke-linecap="round"/><rect y="142" width="400" height="62" fill="#2f5d8e"/><path d="M250 150 h80" stroke="#ffcf8a" stroke-width="3" opacity=".5" stroke-linecap="round"/><path d="M276 160 h40" stroke="#ffcf8a" stroke-width="3" opacity=".5" stroke-linecap="round"/><path d="M40 170 h70" stroke="#ffcf8a" stroke-width="3" opacity=".5" stroke-linecap="round"/><path d="M300 184 h60" stroke="#ffcf8a" stroke-width="3" opacity=".5" stroke-linecap="round"/><path d="M150 192 h50" stroke="#ffcf8a" stroke-width="3" opacity=".5" stroke-linecap="round"/><path d="M104 178 Q134 186 170 178 L164 186 Q134 192 110 186 Z" fill="#6b3f22"/><path d="M140 180 V60" stroke="#4a2c18" stroke-width="2.4"/><path d="M110 174 L176 38 L146 178 Z" fill="#f7efe0" stroke="#d9ccb2" stroke-width="1.4"/><path d="M108 176 L180 32" stroke="#4a2c18" stroke-width="2"/><path d="M0 198 Q100 192 200 200 T400 196 V222 H0 Z" fill="#c9a96a"/><path d="M0 206 Q60 200 120 208" stroke="#5f8a3a" stroke-width="4" fill="none"/><path d="M330 204 L334 186 M340 204 L344 182 M350 204 L350 188" stroke="#5f8a3a" stroke-width="2.4" stroke-linecap="round"/><rect y="222" width="400" height="18" fill="#b89a5e"/><path d="M0 223 H400" stroke="rgba(0,0,0,.14)" stroke-width="2"/>';
  if (id === "karnak") return '<rect width="400" height="240" fill="#9fd6f2"/><circle cx="352" cy="34" r="16" fill="#fff1b0"/><rect x="0" y="40" width="400" height="182" fill="#e8cf9c" opacity=".35"/><path d="M30 222 V60 L40 30 L50 60 V222 Z" fill="#d9b779"/><path d="M40 30 L50 60 V222 H40 Z" fill="#c49c5c"/><g transform="translate(36 80) scale(0.9)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#8a5a2a" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#8a5a2a" stroke-width="1.7"/></g><g transform="translate(34 110) scale(0.8)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#8a5a2a"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#8a5a2a" stroke-width="1.1"/></g><g transform="translate(32 140) scale(0.4)"><path d="M0 6 Q10 -1 20 6 Q10 10 0 6 Z" fill="none" stroke="#8a5a2a" stroke-width="1.6"/><circle cx="10" cy="5.6" r="2.4" fill="#8a5a2a"/><path d="M1 2.4 Q10 -3.6 19 2" stroke="#8a5a2a" stroke-width="1.6" fill="none"/><path d="M8.6 9 L6.6 15 M12 9 Q16.5 13.5 13.4 15.6 Q11.4 16.6 11.4 14.6" stroke="#8a5a2a" stroke-width="1.4" fill="none"/></g><g transform="translate(37 160) scale(0.7)"><path d="M3 16 V5 Q3 0 7 1 Q4.6 3 5.4 6 V16 Z" fill="#8a5a2a"/></g><rect x="64" y="62" width="336" height="16" fill="#d2ae6e"/><rect x="64" y="58" width="336" height="5" fill="#c49c5c"/><path d="M80 222 V96 Q74 74 78 78 L118 78 Q124 74 120 96 V222 Z" fill="#e6c78a"/><path d="M114 96 V222" stroke="#c9a564" stroke-width="10"/><path d="M80 104 H120 M80 112 H120" stroke="#22409a" stroke-width="3"/><g transform="translate(88 126) scale(0.9)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#8a5a2a" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#8a5a2a" stroke-width="1.7"/></g><g transform="translate(100 128) scale(0.8)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#8a5a2a"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#8a5a2a" stroke-width="1.1"/></g><g transform="translate(86 156) scale(1)"><path d="M0 5 l2 -3 2 3 2 -3 2 3 2 -3 2 3 2 -3 2 3" stroke="#22409a" stroke-width="1.4" fill="none" stroke-linejoin="round"/></g><g transform="translate(104 152) scale(0.9)"><circle cx="5" cy="5" r="4.4" fill="none" stroke="#c0452a" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="#c0452a"/></g><g transform="translate(89 176) scale(0.9)"><path d="M2 1 V8 L0 15 M7 1 V8 L9 15 M1 15 H3 M8 15 H10" stroke="#8a5a2a" stroke-width="1.5" fill="none"/></g><g transform="translate(102 182) scale(0.9)"><path d="M0 6 Q5 0 10 6 Z" fill="#8a5a2a"/></g><path d="M140 222 V96 Q134 74 138 78 L178 78 Q184 74 180 96 V222 Z" fill="#e6c78a"/><path d="M174 96 V222" stroke="#c9a564" stroke-width="10"/><path d="M140 104 H180 M140 112 H180" stroke="#c0452a" stroke-width="3"/><g transform="translate(148 126) scale(0.9)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#8a5a2a" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#8a5a2a" stroke-width="1.7"/></g><g transform="translate(160 128) scale(0.8)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#8a5a2a"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#8a5a2a" stroke-width="1.1"/></g><g transform="translate(146 156) scale(1)"><path d="M0 5 l2 -3 2 3 2 -3 2 3 2 -3 2 3 2 -3 2 3" stroke="#22409a" stroke-width="1.4" fill="none" stroke-linejoin="round"/></g><g transform="translate(164 152) scale(0.9)"><circle cx="5" cy="5" r="4.4" fill="none" stroke="#c0452a" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="#c0452a"/></g><g transform="translate(149 176) scale(0.9)"><path d="M2 1 V8 L0 15 M7 1 V8 L9 15 M1 15 H3 M8 15 H10" stroke="#8a5a2a" stroke-width="1.5" fill="none"/></g><g transform="translate(162 182) scale(0.9)"><path d="M0 6 Q5 0 10 6 Z" fill="#8a5a2a"/></g><path d="M200 222 V96 Q194 74 198 78 L238 78 Q244 74 240 96 V222 Z" fill="#e6c78a"/><path d="M234 96 V222" stroke="#c9a564" stroke-width="10"/><path d="M200 104 H240 M200 112 H240" stroke="#22409a" stroke-width="3"/><g transform="translate(208 126) scale(0.9)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#8a5a2a" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#8a5a2a" stroke-width="1.7"/></g><g transform="translate(220 128) scale(0.8)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#8a5a2a"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#8a5a2a" stroke-width="1.1"/></g><g transform="translate(206 156) scale(1)"><path d="M0 5 l2 -3 2 3 2 -3 2 3 2 -3 2 3 2 -3 2 3" stroke="#22409a" stroke-width="1.4" fill="none" stroke-linejoin="round"/></g><g transform="translate(224 152) scale(0.9)"><circle cx="5" cy="5" r="4.4" fill="none" stroke="#c0452a" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="#c0452a"/></g><g transform="translate(209 176) scale(0.9)"><path d="M2 1 V8 L0 15 M7 1 V8 L9 15 M1 15 H3 M8 15 H10" stroke="#8a5a2a" stroke-width="1.5" fill="none"/></g><g transform="translate(222 182) scale(0.9)"><path d="M0 6 Q5 0 10 6 Z" fill="#8a5a2a"/></g><path d="M260 222 V96 Q254 74 258 78 L298 78 Q304 74 300 96 V222 Z" fill="#e6c78a"/><path d="M294 96 V222" stroke="#c9a564" stroke-width="10"/><path d="M260 104 H300 M260 112 H300" stroke="#c0452a" stroke-width="3"/><g transform="translate(268 126) scale(0.9)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#8a5a2a" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#8a5a2a" stroke-width="1.7"/></g><g transform="translate(280 128) scale(0.8)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#8a5a2a"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#8a5a2a" stroke-width="1.1"/></g><g transform="translate(266 156) scale(1)"><path d="M0 5 l2 -3 2 3 2 -3 2 3 2 -3 2 3 2 -3 2 3" stroke="#22409a" stroke-width="1.4" fill="none" stroke-linejoin="round"/></g><g transform="translate(284 152) scale(0.9)"><circle cx="5" cy="5" r="4.4" fill="none" stroke="#c0452a" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="#c0452a"/></g><g transform="translate(269 176) scale(0.9)"><path d="M2 1 V8 L0 15 M7 1 V8 L9 15 M1 15 H3 M8 15 H10" stroke="#8a5a2a" stroke-width="1.5" fill="none"/></g><g transform="translate(282 182) scale(0.9)"><path d="M0 6 Q5 0 10 6 Z" fill="#8a5a2a"/></g><path d="M320 222 V96 Q314 74 318 78 L358 78 Q364 74 360 96 V222 Z" fill="#e6c78a"/><path d="M354 96 V222" stroke="#c9a564" stroke-width="10"/><path d="M320 104 H360 M320 112 H360" stroke="#22409a" stroke-width="3"/><g transform="translate(328 126) scale(0.9)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#8a5a2a" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#8a5a2a" stroke-width="1.7"/></g><g transform="translate(340 128) scale(0.8)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#8a5a2a"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#8a5a2a" stroke-width="1.1"/></g><g transform="translate(326 156) scale(1)"><path d="M0 5 l2 -3 2 3 2 -3 2 3 2 -3 2 3 2 -3 2 3" stroke="#22409a" stroke-width="1.4" fill="none" stroke-linejoin="round"/></g><g transform="translate(344 152) scale(0.9)"><circle cx="5" cy="5" r="4.4" fill="none" stroke="#c0452a" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="#c0452a"/></g><g transform="translate(329 176) scale(0.9)"><path d="M2 1 V8 L0 15 M7 1 V8 L9 15 M1 15 H3 M8 15 H10" stroke="#8a5a2a" stroke-width="1.5" fill="none"/></g><g transform="translate(342 182) scale(0.9)"><path d="M0 6 Q5 0 10 6 Z" fill="#8a5a2a"/></g><rect y="222" width="400" height="18" fill="#d6b67a"/><path d="M0 223 H400" stroke="rgba(0,0,0,.14)" stroke-width="2"/>';
  return "";
}
const EG_SHAI = '<rect x="100" y="166" width="54" height="6" rx="1" fill="#b5835a"/><path d="M104 172 V222 M150 172 V222" stroke="#8a5a32" stroke-width="4"/><ellipse cx="127" cy="165" rx="15" ry="3" fill="#f7f1e3" stroke="#c9b98f" stroke-width="1.2"/><path d="M119 140 L135 140 L132 163 Q127 165 122 163 Z" fill="#fff" fill-opacity=".35" stroke="#b9c6cf" stroke-width="1.3"/><path d="M119.8 146 L134.2 146 L132 163 Q127 165 122 163 Z" fill="#b8571c" opacity=".85"/><path d="M128 146 Q134 134 140 132 M131 140 q6 -3 7 -8" stroke="#3a8a3a" stroke-width="1.6" fill="none"/><ellipse cx="138" cy="131" rx="4" ry="2.2" fill="#4aa34a" transform="rotate(-30 138 131)"/><ellipse cx="134" cy="135" rx="3.6" ry="2" fill="#3a8a3a" transform="rotate(20 134 135)"/><path d="M123 136 q-3 -5 1 -9 M128 134 q-3 -5 1 -9" stroke="#c9c9d3" stroke-width="1.3" fill="none" stroke-linecap="round"/><rect x="139" y="158" width="10" height="6" rx="1" fill="#fff" stroke="#d9a514" stroke-width=".8"/>';
const EG_SPHINX = '<defs><pattern id="stNemesP2" width="10" height="11" patternUnits="userSpaceOnUse"><rect width="10" height="11" fill="#f0c43a"/><rect y="5.5" width="10" height="5.5" fill="#22409a"/></pattern><pattern id="stNemesV2" width="11" height="10" patternUnits="userSpaceOnUse"><rect width="11" height="10" fill="#f0c43a"/><rect x="5.5" width="5.5" height="10" fill="#22409a"/></pattern></defs><rect x="6" y="200" width="100" height="22" fill="#cfae6e"/><rect x="2" y="196" width="108" height="6" fill="#b8955a"/><g transform="translate(20 203) scale(0.9)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#8a5a2a" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#8a5a2a" stroke-width="1.7"/></g><g transform="translate(42 205) scale(0.6)"><path d="M0 6 Q10 -1 20 6 Q10 10 0 6 Z" fill="none" stroke="#8a5a2a" stroke-width="1.6"/><circle cx="10" cy="5.6" r="2.4" fill="#8a5a2a"/><path d="M1 2.4 Q10 -3.6 19 2" stroke="#8a5a2a" stroke-width="1.6" fill="none"/><path d="M8.6 9 L6.6 15 M12 9 Q16.5 13.5 13.4 15.6 Q11.4 16.6 11.4 14.6" stroke="#8a5a2a" stroke-width="1.4" fill="none"/></g><g transform="translate(64 203) scale(0.8)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#8a5a2a"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#8a5a2a" stroke-width="1.1"/></g><g transform="translate(86 205) scale(1)"><circle cx="5" cy="5" r="4.4" fill="none" stroke="#8a5a2a" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="#8a5a2a"/></g><g transform="translate(112 0) scale(-1 1)"><path d="M14 196 Q12 176 30 172 L66 170 Q70 150 80 140 L96 140 Q104 152 102 170 L104 196 Z" fill="#e2c07c"/><path d="M84 196 V184 H104 V196 M60 196 V186 H80 V196" fill="#d9b46c"/><path d="M60 196 H104" stroke="#b8955a" stroke-width="1.4"/><path d="M14 196 Q8 186 12 176" stroke="#d9b46c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M76 142 Q78 128 88 126 Q98 128 100 142 L102 158 L74 158 Z" fill="url(#stNemesV2)"/><ellipse cx="88" cy="144" rx="8.4" ry="10" fill="#e8c88a"/><path d="M84 141 h2.4 M90 141 h2.4" stroke="#5a3a1c" stroke-width="1.6"/><path d="M85 150 q3 2 6 0" stroke="#8a5a2a" stroke-width="1.2" fill="none"/><path d="M88 154 V164" stroke="#8a5a2a" stroke-width="3"/></g>';
const EG_DOOR = '<rect x="150" y="26" width="250" height="196" fill="#e2c48a"/><path d="M154 34 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 44 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 54 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 64 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 74 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 84 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 94 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 104 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 114 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 124 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 134 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 144 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 154 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 164 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 174 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 184 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 194 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 204 H396" stroke="#d1b075" stroke-width="2"/><path d="M154 214 H396" stroke="#d1b075" stroke-width="2"/><rect x="150" y="26" width="250" height="12" fill="#22409a"/><path d="M150 38 H400" stroke="#d9a514" stroke-width="3"/><rect x="244" y="56" width="62" height="130" rx="31" fill="#f4e2b4" stroke="#9a6f0a" stroke-width="3"/><path d="M244 192 H306" stroke="#9a6f0a" stroke-width="4"/><g transform="translate(263 64) scale(1.44)"><circle cx="5" cy="5" r="4.4" fill="none" stroke="#c0452a" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="#c0452a"/></g><g transform="translate(263 84) scale(1.26)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#3a2a1c" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#3a2a1c" stroke-width="1.7"/></g><g transform="translate(264 104) scale(0.99)"><path d="M0 6 Q10 -1 20 6 Q10 10 0 6 Z" fill="none" stroke="#22409a" stroke-width="1.6"/><circle cx="10" cy="5.6" r="2.4" fill="#22409a"/><path d="M1 2.4 Q10 -3.6 19 2" stroke="#22409a" stroke-width="1.6" fill="none"/><path d="M8.6 9 L6.6 15 M12 9 Q16.5 13.5 13.4 15.6 Q11.4 16.6 11.4 14.6" stroke="#22409a" stroke-width="1.4" fill="none"/></g><g transform="translate(263 124) scale(1.17)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#3a2a1c"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#3a2a1c" stroke-width="1.1"/></g><g transform="translate(264 144) scale(1.17)"><path d="M0 5 l2 -3 2 3 2 -3 2 3 2 -3 2 3 2 -3 2 3" stroke="#22409a" stroke-width="1.4" fill="none" stroke-linejoin="round"/></g><g transform="translate(263 164) scale(1.17)"><path d="M2 1 V8 L0 15 M7 1 V8 L9 15 M1 15 H3 M8 15 H10" stroke="#3a2a1c" stroke-width="1.5" fill="none"/></g><g transform="translate(168 56) scale(1.1)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#3a2a1c"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#3a2a1c" stroke-width="1.1"/></g><g transform="translate(186 78) scale(1.1)"><path d="M3 16 V5 Q3 0 7 1 Q4.6 3 5.4 6 V16 Z" fill="#22409a"/></g><g transform="translate(168 100) scale(1.1)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#c0452a" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#c0452a" stroke-width="1.7"/></g><g transform="translate(186 122) scale(1.1)"><path d="M0 6 Q5 0 10 6 Z" fill="#3a2a1c"/></g><g transform="translate(168 144) scale(0.9)"><path d="M0 6 Q10 -1 20 6 Q10 10 0 6 Z" fill="none" stroke="#22409a" stroke-width="1.6"/><circle cx="10" cy="5.6" r="2.4" fill="#22409a"/><path d="M1 2.4 Q10 -3.6 19 2" stroke="#22409a" stroke-width="1.6" fill="none"/><path d="M8.6 9 L6.6 15 M12 9 Q16.5 13.5 13.4 15.6 Q11.4 16.6 11.4 14.6" stroke="#22409a" stroke-width="1.4" fill="none"/></g><g transform="translate(186 166) scale(1.1)"><path d="M2 1 V8 L0 15 M7 1 V8 L9 15 M1 15 H3 M8 15 H10" stroke="#c0452a" stroke-width="1.5" fill="none"/></g><g transform="translate(168 188) scale(1.1)"><path d="M0 5 l2 -3 2 3 2 -3 2 3 2 -3 2 3 2 -3 2 3" stroke="#3a2a1c" stroke-width="1.4" fill="none" stroke-linejoin="round"/></g><g transform="translate(336 56) scale(1.1)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#22409a"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#22409a" stroke-width="1.1"/></g><g transform="translate(354 78) scale(1.1)"><path d="M3 16 V5 Q3 0 7 1 Q4.6 3 5.4 6 V16 Z" fill="#c0452a"/></g><g transform="translate(336 100) scale(1.1)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#3a2a1c" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#3a2a1c" stroke-width="1.7"/></g><g transform="translate(354 122) scale(1.1)"><path d="M0 6 Q5 0 10 6 Z" fill="#22409a"/></g><g transform="translate(336 144) scale(0.9)"><path d="M0 6 Q10 -1 20 6 Q10 10 0 6 Z" fill="none" stroke="#c0452a" stroke-width="1.6"/><circle cx="10" cy="5.6" r="2.4" fill="#c0452a"/><path d="M1 2.4 Q10 -3.6 19 2" stroke="#c0452a" stroke-width="1.6" fill="none"/><path d="M8.6 9 L6.6 15 M12 9 Q16.5 13.5 13.4 15.6 Q11.4 16.6 11.4 14.6" stroke="#c0452a" stroke-width="1.4" fill="none"/></g><g transform="translate(354 166) scale(1.1)"><path d="M2 1 V8 L0 15 M7 1 V8 L9 15 M1 15 H3 M8 15 H10" stroke="#3a2a1c" stroke-width="1.5" fill="none"/></g><g transform="translate(336 188) scale(1.1)"><path d="M0 5 l2 -3 2 3 2 -3 2 3 2 -3 2 3 2 -3 2 3" stroke="#22409a" stroke-width="1.4" fill="none" stroke-linejoin="round"/></g>';


// prices: everything is half its original price (rounded to the nearest 5)
ST_ITEMS.forEach(it => { if (it.price) it.price = Math.max(5, Math.round(it.price / 10) * 5); });
const ST_BY_ID = {};
ST_ITEMS.forEach(it => { ST_BY_ID[it.id] = it; });
const ST_DEFAULT = { top: "tee", legs: "trousers", feet: "boots", laces: "blacklaces", vehicle: "roadamb", livery: "classic", lights: "stdlights", wheels: "stdwheels", bg: "garage", horn: "hornstd" };
const ST_DEFAULT_PERIOP = { role: "periop", hat: "theatrecap", top: "theatrescrubs", legs: "scrubpants", feet: "clogs", laces: "blacklaces", tlight: "stdlight", ttable: "stdtable", tmon: "stdmon", bg: "theatregreen" };

function stItemSvg(id, ctx) {
  const it = ST_BY_ID[id];
  if (!it || !it.svg) return "";
  return typeof it.svg === "function" ? it.svg(ctx) : it.svg;
}

/* the paramedic, in its own 200 x 440 box */
function stChar(eq) {
  const feet = ST_BY_ID[eq.feet] || ST_BY_ID.boots;
  const hand = eq.hand && ST_BY_ID[eq.hand];
  let s = "";
  const hair = eq.hair && ST_BY_ID[eq.hair];
  if (hair && hair.under) s += hair.under;
  s += stItemSvg(eq.back);
  if (hand && hand.behind) s += stItemSvg(eq.hand);
  s += stItemSvg(eq.legs || "trousers");
  s += stItemSvg(feet.id);
  if (feet.laces) s += stItemSvg(eq.laces || "blacklaces", feet);
  s += '<path d="M77 160 Q78 192 73 216 H127 Q122 192 123 160 Z" fill="url(#stNeck)"/>';
  s += '<path d="M50 226 L34 300 M150 226 L166 300" stroke="' + SKIN + '" stroke-width="24" stroke-linecap="round" fill="none"/>';
  s += stItemSvg(eq.top || "tee");
  const back = eq.back && ST_BY_ID[eq.back];
  if (back && back.front) s += back.front;
  s += stItemSvg(eq.neck);
  s += stItemSvg(eq.taonga);
  s += stItemSvg(eq.badge);
  s += stItemSvg(eq.music);
  if (hand && !hand.behind) s += stItemSvg(eq.hand);
  const glove = eq.gloves && ST_BY_ID[eq.gloves] && ST_BY_ID[eq.gloves].hand;
  const handCol = glove || SKIN;
  s += '<circle cx="33" cy="305" r="14" fill="' + handCol + '"/><circle cx="167" cy="305" r="14" fill="' + handCol + '"/>';
  s += glove ? '<path d="M24 292 L42 292 M158 292 L176 292" stroke="' + glove + '" stroke-width="7" stroke-linecap="round"/>' : '<path d="M160 300 q6 -4 12 0 M26 300 q6 -4 12 0" stroke="' + SKIN_D + '" stroke-width="2" fill="none"/>';
  s += '<use href="#stHead" x="15" y="0"/>';
  s += stItemSvg(eq.face) + stItemSvg(eq.beard) + stItemSvg(eq.teeth) + stItemSvg(eq.ears);
  s += stItemSvg(eq.hair);
  s += stItemSvg(eq.mask);
  s += stItemSvg(eq.eyes);
  s += stItemSvg(eq.hat);
  return s;
}

/* the ambulance, drawn straight into scene coordinates */
const AMB_BODY = "M174 90 Q168 90 168 96 L168 204 L392 204 L392 158 Q392 149 386 142 L364 110 Q358 103 348 103 L348 96 Q348 90 342 90 Z";
function stLivery(id) {
  const more = stLiveryMore(id); if (more) return more;
  const band = (y, h, col) => '<rect x="160" y="' + y + '" width="240" height="' + h + '" fill="' + col + '"/>';
  if (id === "battenburg") {
    let s = band(80, 130, "#e3ec2c");
    for (let i = 0; i < 15; i++) {
      s += '<rect x="' + (168 + i * 16) + '" y="160" width="16" height="16" fill="' + (i % 2 ? "#e3ec2c" : "#1d6b3a") + '"/>';
      s += '<rect x="' + (168 + i * 16) + '" y="176" width="16" height="16" fill="' + (i % 2 ? "#1d6b3a" : "#e3ec2c") + '"/>';
    }
    return s;
  }
  if (id === "racing") return band(80, 130, "#f7f7f2") + band(150, 12, "#2557d6") + band(166, 6, "#2557d6") + band(176, 4, "#e03a2f");
  if (id === "pink") {
    let s = band(80, 130, "#ff9ec7");
    for (let y = 98; y < 210; y += 18) for (let x = 176 + ((y / 18) % 2) * 9; x < 396; x += 18) s += '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#fff" opacity=".85"/>';
    return s;
  }
  if (id === "flames") return band(80, 130, "#1d1d24") + '<path d="M392 150 L300 150 Q284 140 270 154 Q258 136 238 156 Q226 146 210 160 Q236 168 214 178 Q246 176 236 192 Q262 182 270 196 Q284 184 300 196 L392 196 Z" fill="#f39a1e"/><path d="M392 158 L310 158 Q296 152 286 162 Q276 152 262 166 Q282 170 268 180 Q292 178 292 188 Q304 180 318 188 L392 188 Z" fill="#f6d31c"/>';
  if (id === "rainbow") { let s = ""; RAINBOW6.forEach((c, i) => { s += band(84 + i * 21, 22, c); }); return s; }
  if (id === "galaxy") {
    let s = '<rect x="160" y="80" width="240" height="130" fill="url(#stGalaxy)"/>';
    [[190, 110], [222, 132], [260, 102], [300, 140], [330, 118], [210, 180], [280, 176], [356, 170], [244, 156], [318, 192]].forEach(([x, y], i) => { s += '<circle cx="' + x + '" cy="' + y + '" r="' + (i % 3 ? 1.6 : 2.6) + '" fill="#fff"/>'; });
    return s + '<ellipse cx="250" cy="150" rx="60" ry="20" fill="#ff5fa2" opacity=".28"/>';
  }
  if (id === "gold") return '<rect x="160" y="80" width="240" height="130" fill="url(#stGoldWide)"/><path d="M190 96 L230 96 L170 200 L160 200 Z" fill="#fff" opacity=".18"/>';
  return band(80, 130, "#f7f7f2") + band(166, 10, "#1d6b3a") + band(178, 4, "#e3ec2c");
}

/* the rescue helicopter and the air ambulance plane share the paint, underglow and flag */
const HELI_BODY = "M232 128 Q238 112 268 110 L320 110 Q352 112 362 140 Q370 164 360 186 Q354 194 340 194 L250 194 Q236 194 232 180 L232 156 L178 146 L170 128 L166 118 L176 118 L186 134 L232 140 Z";
const PLANE_BODY = "M160 150 Q160 138 176 137 L352 139 Q388 143 396 162 Q388 182 352 185 L176 185 Q160 185 160 172 Z M162 140 L174 84 L198 84 L214 140 Z";
function stAirText(t, x, y, size, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="' + size + '" letter-spacing=".8" fill="' + col + '">' + t + '</text>'; }
function stLiveryText(liv) { return LIVERY_TEXT_MORE[liv] || { battenburg: "#1d6b3a", racing: "#2557d6", pink: "#b0186a", flames: "#f6d31c", rainbow: "#ffffff", galaxy: "#ffffff", gold: "#7a5806" }[liv] || "#1d6b3a"; }
function stGlow(eq, cx, rx) {
  if (!eq.glow) return "";
  if (eq.glow === "fairyglow") return fairyLights(cx, rx);
  const gc = { pinkglow: "#ff4fb0", greenglow: "#3dff7a" }[eq.glow];
  return '<ellipse class="st-glow" cx="' + cx + '" cy="216" rx="' + rx + '" ry="10" fill="' + (gc || "url(#stRainbowH)") + '" opacity=".8" filter="url(#stBlur)"/>';
}
function stHeli(eq) {
  const liv = eq.livery || "classic";
  let s = stGlow(eq, 290, 80);
  // skids
  s += '<path d="M256 194 L250 212 M330 194 L336 212" stroke="#5b6068" stroke-width="4"/><path d="M226 214 H352 Q362 214 364 206" stroke="#3a3d43" stroke-width="5" fill="none" stroke-linecap="round"/>';
  // body + paint
  s += '<g clip-path="url(#stHeliClip)">' + stLivery(liv) + '</g><path d="' + HELI_BODY + '" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2"/>';
  // windscreen, windows, door
  s += '<path d="M330 114 Q352 118 360 142 L360 152 L328 152 Z" fill="#26364a"/><path d="M336 120 Q346 124 352 136" stroke="#fff" stroke-width="2" opacity=".4" fill="none"/>';
  s += '<rect x="280" y="120" width="40" height="28" rx="5" fill="#d6e2ec" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/><path d="M276 116 V192 M324 116 V192" stroke="rgba(0,0,0,.22)" stroke-width="2"/>';
  s += '<rect x="250" y="151" width="68" height="14" rx="3" fill="rgba(255,255,255,.75)"/>' + stAirText("RESCUE", 284, 162, 11.5, "#c8102e");
  // tail fin and tail rotor
  s += '<path d="M166 118 L160 100 L172 100 L180 126 Z" fill="#e03a2f"/><g class="st-trotor"><circle cx="168" cy="110" r="13" fill="rgba(120,125,135,.25)"/><path d="M168 97 V123" stroke="#4a4f57" stroke-width="2.5"/></g>';
  // flag painted on the tail boom
  if (eq.flag) s += '<g transform="translate(196 133) scale(.32)">' + stFlagArt(eq.flag) + '</g>';
  // mast and main rotor
  s += '<rect x="286" y="96" width="10" height="16" rx="2" fill="#5b6068"/><ellipse cx="291" cy="96" rx="6" ry="3" fill="#3a3d43"/>';
  s += '<g class="st-rotor"><ellipse cx="291" cy="94" rx="112" ry="3.2" fill="rgba(70,75,85,.85)"/><ellipse cx="291" cy="94" rx="112" ry="7" fill="rgba(120,125,135,.18)"/></g>';
  s += '<circle cx="361" cy="182" r="3" fill="#ff2a2a" class="st-lb a"/><circle cx="240" cy="194" r="3" fill="#ff2a2a" class="st-lb b"/>';
  return s;
}
function stPlane(eq) {
  const liv = eq.livery || "classic";
  const rim = { chrome: "url(#stChrome)", goldwheels: "url(#stGold)", rainbowwheels: "url(#stRainbowR)" }[eq.wheels] || "#9aa0a8";
  let s = stGlow(eq, 280, 110);
  // landing gear
  s += '<path d="M262 184 L262 206 M368 182 L368 208" stroke="#5b6068" stroke-width="4"/>';
  [[262, 210, 11], [368, 212, 9]].forEach(([x, y, r]) => { s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#1c1e22"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.5) + '" fill="' + rim + '"/>'; });
  // tailplane behind
  s += '<path d="M168 128 L150 122 L150 130 L170 136 Z" fill="#c7ccd2" stroke="rgba(0,0,0,.25)" stroke-width="1"/>';
  // fuselage + fin, painted
  s += '<g clip-path="url(#stPlaneClip)">' + stLivery(liv) + '</g><path d="' + PLANE_BODY + '" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2"/>';
  // cockpit and cabin windows
  s += '<path d="M360 146 Q378 148 386 158 L360 158 Z" fill="#26364a"/>';
  for (let i = 0; i < 6; i++) s += '<ellipse cx="' + (238 + i * 18) + '" cy="158" rx="4.6" ry="5.4" fill="#d6e2ec" stroke="rgba(0,0,0,.25)" stroke-width="1"/>';
  s += '<path d="M222 142 V182 M226 142 V182" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/>';
  s += '<rect x="234" y="139.5" width="96" height="10" rx="2" fill="rgba(255,255,255,.75)"/>' + stAirText("AIR AMBULANCE", 282, 147.5, 8.2, "#c8102e");
  // wing, engine and spinning propeller
  s += '<ellipse cx="270" cy="176" rx="70" ry="5" fill="#b9c0c8" stroke="rgba(0,0,0,.3)" stroke-width="1.2"/>';
  s += '<path d="M284 168 H322 Q332 170 332 176 Q332 182 322 184 H284 Z" fill="#e6e9ee" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/><path d="M332 174 l6 0" stroke="#3a3d43" stroke-width="4" stroke-linecap="round"/>';
  s += '<g class="st-prop"><ellipse cx="340" cy="176" rx="3" ry="20" fill="rgba(70,75,85,.75)"/></g><ellipse cx="340" cy="176" rx="2" ry="20" fill="rgba(120,125,135,.18)"/>';
  // flag painted on the tail fin
  if (eq.flag) s += '<g transform="translate(180 98) scale(.36)">' + stFlagArt(eq.flag) + '</g>';
  s += '<circle cx="176" cy="86" r="3" fill="#ff2a2a" class="st-lb a"/><circle cx="394" cy="162" r="2.5" fill="#fff4b0"/>';
  return s;
}
function stAmb(eq) {
  if (eq.vehicle === "heli") return stHeli(eq);
  if (eq.vehicle === "plane") return stPlane(eq);
  if (ST_VEH[eq.vehicle]) return ST_VEH[eq.vehicle](eq);
  const liv = eq.livery || "classic";
  const textCol = stLiveryText(liv);
  let s = "";
  // underglow
  if (eq.glow === "fairyglow") s += fairyLights(280, 122);
  else if (eq.glow) {
    const gc = { pinkglow: "#ff4fb0", greenglow: "#3dff7a" }[eq.glow];
    s += gc ? '<ellipse class="st-glow" cx="280" cy="216" rx="122" ry="10" fill="' + gc + '" opacity=".75" filter="url(#stBlur)"/>'
            : '<ellipse class="st-glow" cx="280" cy="216" rx="122" ry="10" fill="url(#stRainbowH)" opacity=".85" filter="url(#stBlur)"/>';
  }
  // roof items that sit behind the box (surfboards on a rack)
  if (eq.roof === "rack") s += '<path d="M190 90 V82 M320 90 V82" stroke="#555" stroke-width="4"/><rect x="180" y="78" width="150" height="5" rx="2" fill="#444"/><path d="M176 72 Q260 60 344 72 Q260 80 176 72 Z" fill="#17a2b8" stroke="#0f7e8f" stroke-width="2"/><path d="M186 64 Q262 52 336 64 Q262 72 186 64 Z" fill="#ff8f3d" stroke="#d96a1b" stroke-width="2"/>';
  s += stAmbMore(eq, "behind");
  s += stFlagOnAmb(eq);
  // body + paint
  s += '<g clip-path="url(#stAmbClip)">' + stLivery(liv) + '</g>';
  s += '<path d="' + AMB_BODY + '" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2"/>';
  // windows, doors and details
  s += '<path d="M352 112 L362 112 Q366 112 368 116 L382 140 L352 140 Z" fill="#26364a"/><path d="M356 116 L362 116 L366 124" stroke="#fff" stroke-width="2" opacity=".4" fill="none"/>';
  s += '<path d="M348 104 V200" stroke="rgba(0,0,0,.3)" stroke-width="2"/><path d="M290 96 V200 M230 96 V200" stroke="rgba(0,0,0,.18)" stroke-width="2"/>';
  s += '<rect x="176" y="100" width="34" height="22" rx="3" fill="#d6e2ec" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>';
  s += '<rect x="296" y="102" width="40" height="22" rx="3" fill="#d6e2ec" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>';
  s += '<text x="258" y="148" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="17" letter-spacing="1" fill="' + textCol + '">AMBULANCE</text>';
  s += '<rect x="340" y="146" width="8" height="3" rx="1.5" fill="rgba(0,0,0,.45)"/>';
  s += '<path d="M350 126 L344 124 L344 136 L350 136 Z" fill="#222"/>';
  s += '<rect x="384" y="150" width="8" height="9" rx="2" fill="#fff4b0"/><rect x="168" y="138" width="6" height="16" rx="2" fill="#e03a2f"/>';
  s += '<rect x="164" y="194" width="12" height="12" rx="3" fill="#33363c"/><rect x="384" y="190" width="12" height="16" rx="3" fill="#33363c"/>';
  // decals
  if (eq.decal === "heart") s += rainbowHeart(316, 168, 0.75).replace(/#1f1f24/g, "rgba(255,255,255,.9)");
  if (eq.decal === "stars") s += '<g fill="#fff6a8" stroke="#d9a514" stroke-width="1.5"><path d="M246 112 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z"/><path d="M276 124 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/><path d="M220 116 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z"/></g>';
  if (eq.decal === "onboard") s += '<g transform="translate(193 111) rotate(45)"><rect x="-9" y="-9" width="18" height="18" fill="#ffd23f" stroke="#222" stroke-width="1.5"/></g><text x="193" y="110" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="4" fill="#222">PATHBABY</text><text x="193" y="115" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="3.6" fill="#222">ON BOARD</text>';
  if (eq.decal === "googly") s += '<circle cx="364" cy="124" r="7" fill="#fff" stroke="#222" stroke-width="1.5"/><circle class="st-googly" cx="366" cy="127" r="3.5" fill="#111"/><circle cx="378" cy="132" r="6" fill="#fff" stroke="#222" stroke-width="1.5"/><circle class="st-googly" cx="380" cy="135" r="3" fill="#111"/>';
  // light bar on the front of the roof
  const lb = eq.lights || "stdlights";
  s += '<rect x="304" y="83" width="40" height="8" rx="2" fill="#2b2b33"/>';
  if (lb === "rainbowlights") RAINBOW6.forEach((c, i) => { s += '<rect class="st-lb ' + (i % 2 ? "b" : "a") + '" x="' + (305 + i * 6.4) + '" y="84" width="6" height="6" rx="1.5" fill="' + c + '"/>'; });
  else if (lb === "goldlights") s += '<rect class="st-lb a" x="305" y="84" width="18" height="6" rx="2" fill="#ffd23f"/><rect class="st-lb b" x="325" y="84" width="18" height="6" rx="2" fill="#f6a800"/>';
  else s += '<rect class="st-lb a" x="305" y="84" width="18" height="6" rx="2" fill="#ff2a2a"/><rect class="st-lb b" x="325" y="84" width="18" height="6" rx="2" fill="#2a6bff"/>';
  s += '<rect x="170" y="86" width="8" height="5" rx="2" fill="#ff2a2a" class="st-lb b"/>';
  // wheels
  const rim = { chrome: "url(#stChrome)", goldwheels: "url(#stGold)", rainbowwheels: "url(#stRainbowR)" }[eq.wheels] || "#9aa0a8";
  [212, 346].forEach(cx => {
    s += '<circle cx="' + cx + '" cy="204" r="21" fill="#1c1e22"/><circle cx="' + cx + '" cy="205" r="17" fill="#26282d"/>';
    s += '<circle cx="' + cx + '" cy="205" r="9.5" fill="' + rim + '" stroke="#5b6068" stroke-width="1.5"/><circle cx="' + cx + '" cy="205" r="3" fill="#3a3d43"/>';
  });
  // roof items in front
  if (eq.roof === "antlers") s += '<g stroke="#7a4b23" stroke-width="4" stroke-linecap="round" fill="none"><path d="M318 82 Q312 62 300 56 M312 68 L304 70 M306 60 Q310 52 306 46"/><path d="M332 82 Q338 62 350 56 M338 68 L346 70 M344 60 Q340 52 344 46"/></g><circle cx="394" cy="168" r="6" fill="#e8121f"/><circle cx="392" cy="166" r="2" fill="#ff9a9a"/>';
  if (eq.roof === "balloons") s += '<path d="M200 90 Q196 70 190 46 M210 90 Q212 66 214 40 M220 90 Q228 70 238 50" stroke="#666" stroke-width="1.2" fill="none"/><ellipse cx="190" cy="36" rx="11" ry="13" fill="#ff5fa2"/><ellipse cx="214" cy="30" rx="11" ry="13" fill="#ffd23f"/><ellipse cx="238" cy="40" rx="11" ry="13" fill="#38c6f4"/>';
  s += stAmbMore(eq, "front");
  if (eq.roof === "duck") s += '<g transform="translate(240 50)"><ellipse cx="0" cy="26" rx="38" ry="16" fill="#ffd23f"/><circle cx="20" cy="2" r="16" fill="#ffd23f"/><path d="M34 2 Q48 4 34 10 Z" fill="#f39a1e"/><circle cx="24" cy="-2" r="3" fill="#222"/><path d="M-36 20 Q-48 10 -40 4 Q-30 14 -30 22 Z" fill="#f6c90e"/><path d="M-10 22 Q4 34 14 24" stroke="#e8b80a" stroke-width="3" fill="none"/></g>';
  return s;
}

/* the operating theatre, drawn into the same space as the ambulance */
function stTheatre(eq) {
  let s = "";
  const lt = eq.tlight || "stdlight";
  // an outdoor theatre: any place to park that isn't one of the theatre walls. The light gets a floor stand.
  const bgIt = ST_BY_ID[eq.bg], outdoor = !!(bgIt && bgIt.role !== "periop");
  if (outdoor) s += '<path d="M186 218 V20 H282" stroke="#9aa1ab" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M172 220 H200" stroke="#6f7680" stroke-width="5" stroke-linecap="round"/><circle cx="174" cy="221" r="3" fill="#33363c"/><circle cx="198" cy="221" r="3" fill="#33363c"/>';
  // the camel stands behind the table
  if (eq.vehicle && ST_VEH[eq.vehicle]) s += '<g transform="translate(-20 22.2) scale(.9)">' + ST_VEH[eq.vehicle](Object.assign({}, eq, { flag: null, glow: null })) + '</g>';
  // wall extras
  if (eq.twall === "fairylights") {
    s += '<path d="M150 22 Q210 42 270 22 Q330 42 400 22" stroke="#555" stroke-width="1.2" fill="none"/>';
    for (let i = 0; i < 16; i++) { const x = 156 + i * 15, y = 22 + Math.abs(Math.sin((x - 150) / 120 * Math.PI)) * 16; s += '<circle class="st-lb ' + (i % 2 ? "a" : "b") + '" cx="' + x + '" cy="' + (y + 3) + '" r="3" fill="' + RAINBOW6[i % 6] + '"/>'; }
  }
  if (eq.twall === "bunting") {
    s += '<path d="M150 16 Q275 40 400 16" stroke="#666" stroke-width="1.2" fill="none"/>';
    for (let i = 0; i < 11; i++) { const x = 156 + i * 22, y = 16 + Math.sin((x - 150) / 250 * Math.PI) * 12; s += '<path d="M' + (x - 8) + ' ' + (y + 1) + ' L' + (x + 8) + ' ' + (y + 1) + ' L' + x + ' ' + (y + 17) + ' Z" fill="' + RAINBOW6[i % 6] + '"/>'; }
  }
  s += stFlagOnWall(eq, outdoor);
  // monitor on a stand
  s += '<rect x="377" y="124" width="5" height="88" fill="#9aa1ab"/><path d="M362 214 H396" stroke="#6f7680" stroke-width="5" stroke-linecap="round"/><circle cx="364" cy="219" r="3.5" fill="#33363c"/><circle cx="394" cy="219" r="3.5" fill="#33363c"/>';
  s += '<rect x="356" y="90" width="42" height="36" rx="4" fill="#cfd5dc" stroke="#8a9099" stroke-width="2"/>';
  if (eq.tmon === "babymon") s += '<rect x="360" y="94" width="34" height="27" rx="2" fill="#ffd9e8"/><circle cx="377" cy="107" r="9" fill="#f9c9a8"/><circle cx="374" cy="105" r="1.5" fill="#222"/><circle cx="380" cy="105" r="1.5" fill="#222"/><ellipse cx="377" cy="111" rx="3" ry="2" fill="#7fc8f8"/><path d="M377 98 q3 -3 1 -5" stroke="#8a552c" stroke-width="1.5" fill="none"/>';
  else {
    s += '<rect x="360" y="94" width="34" height="27" rx="2" fill="#0f141b"/>';
    const tr = '<path class="st-trace" d="M361 110 H368 L370 106 L372 110 H374 L376 98 L378 116 L380 110 H386 L388 107 L390 110 H393" fill="none" stroke-width="1.8" stroke-linejoin="round"';
    s += eq.tmon === "rainbowmon" ? tr + ' stroke="url(#stRainbowH)"/>' : tr + ' stroke="#3dff7a"/>';
    s += '<text x="391" y="100" text-anchor="end" font-family="Arial, sans-serif" font-size="5" font-weight="700" fill="#3dff7a">72</text><text x="391" y="119" text-anchor="end" font-family="Arial, sans-serif" font-size="4.5" font-weight="700" fill="#5ad7ff">98%</text>';
  }
  // operating table
  const tFrame = eq.ttable === "goldtable" ? "url(#stGold)" : "#9aa3ad";
  const tPad = eq.ttable === "pinktable" ? "#ff8fbf" : eq.ttable === "goldtable" ? "#3a2a6a" : "#2b3140";
  s += '<path d="M256 222 L266 206 H298 L308 222 Z" fill="' + tFrame + '" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/><rect x="273" y="168" width="18" height="40" fill="' + tFrame + '" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/>';
  s += '<rect x="194" y="160" width="176" height="10" rx="3" fill="' + tFrame + '" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>';
  s += '<rect x="196" y="150" width="172" height="12" rx="6" fill="' + tPad + '"/>';
  if (eq.decal === "hieroglyphs") s += '<rect x="274" y="170" width="16" height="36" rx="8" fill="#f4e2b4" stroke="#9a6f0a" stroke-width="1.6"/><path d="M273 208.5 H291" stroke="#9a6f0a" stroke-width="2"/><g transform="translate(278.2 174) scale(0.75)"><circle cx="5" cy="5" r="4.4" fill="none" stroke="#c0452a" stroke-width="1.5"/><circle cx="5" cy="5" r="1.4" fill="#c0452a"/></g><g transform="translate(279.2 183) scale(0.62)"><ellipse cx="4" cy="3.6" rx="2.6" ry="3.2" fill="none" stroke="#3a2a1c" stroke-width="1.6"/><path d="M0 7.6 H8 M4 6.6 V16" stroke="#3a2a1c" stroke-width="1.7"/></g><g transform="translate(277 194) scale(0.68)"><path d="M1 7 Q3 2 7 3 L13 5 L7.4 6.4 Q10.6 10.4 8.4 13.4 H4.4 Q1 11 1 7 Z" fill="#22409a"/><circle cx="5.6" cy="4.8" r=".9" fill="#fff"/><path d="M5 13.4 V16 M7.4 13.4 V16" stroke="#22409a" stroke-width="1.1"/></g><rect x="265" y="211" width="34" height="9" rx="4.5" fill="#f4e2b4" stroke="#9a6f0a" stroke-width="1.4"/><g transform="translate(270 213) scale(0.75)"><path d="M0 5 l2 -3 2 3 2 -3 2 3 2 -3 2 3 2 -3 2 3" stroke="#22409a" stroke-width="1.4" fill="none" stroke-linejoin="round"/></g><g transform="translate(284 212.6) scale(0.4)"><path d="M0 6 Q10 -1 20 6 Q10 10 0 6 Z" fill="none" stroke="#3a2a1c" stroke-width="1.6"/><circle cx="10" cy="5.6" r="2.4" fill="#3a2a1c"/><path d="M1 2.4 Q10 -3.6 19 2" stroke="#3a2a1c" stroke-width="1.6" fill="none"/><path d="M8.6 9 L6.6 15 M12 9 Q16.5 13.5 13.4 15.6 Q11.4 16.6 11.4 14.6" stroke="#3a2a1c" stroke-width="1.4" fill="none"/></g>';
  // whoever is on the table
  if (eq.tpatient === "teddy") s += '<g><circle cx="212" cy="136" r="13" fill="#b07a45"/><circle cx="203" cy="125" r="5" fill="#b07a45"/><circle cx="221" cy="125" r="5" fill="#b07a45"/><ellipse cx="212" cy="140" rx="6" ry="4.5" fill="#e3c29b"/><circle cx="212" cy="138" r="2" fill="#222"/><path d="M206 132 l3 0 M215 132 l3 0" stroke="#222" stroke-width="1.8" stroke-linecap="round"/><path d="M226 150 Q236 128 300 132 Q350 134 356 150 Z" fill="#5aa9e6"/><path d="M240 150 Q270 138 300 140" stroke="#3f8fd0" stroke-width="2" fill="none"/></g>';
  if (eq.tpatient === "manikin") s += '<g><circle cx="212" cy="138" r="12" fill="#c9ccd1"/><path d="M207 135 h3 M214 135 h3" stroke="#8a9099" stroke-width="2" stroke-linecap="round"/><path d="M209 143 q3 2 6 0" stroke="#8a9099" stroke-width="1.6" fill="none"/><path d="M224 150 Q234 130 300 134 Q350 136 358 150 Z" fill="#2e9b75"/><path d="M240 150 Q270 140 300 142" stroke="#257d5e" stroke-width="2" fill="none"/></g>';
  if (eq.tpatient === "chicken") s += '<g><ellipse cx="282" cy="142" rx="66" ry="7" fill="#ffd23f" stroke="#e8b80a" stroke-width="1.5"/><circle cx="214" cy="138" r="9" fill="#ffd23f" stroke="#e8b80a" stroke-width="1.5"/><path d="M208 130 q2 -8 5 -2 q2 -8 5 -1 q3 -6 4 2" fill="#e8121f"/><path d="M205 139 L196 141 L205 143 Z" fill="#f39a1e"/><path d="M211 136 l3 3 M214 136 l-3 3" stroke="#222" stroke-width="1.4"/><path d="M344 140 l12 -6 M344 144 l12 6" stroke="#f39a1e" stroke-width="2.5" stroke-linecap="round"/></g>';
  // theatre light on a ceiling arm
  const hous = lt === "goldlight" ? "url(#stGold)" : "#dfe4ea";
  if (lt === "disco") {
    s += '<path d="M282 ' + (outdoor ? 20 : 0) + ' V40" stroke="#9aa1ab" stroke-width="3"/><circle cx="282" cy="60" r="20" fill="url(#stChrome)" stroke="#8a9099" stroke-width="1.5"/><path d="M262 60 H302 M266 50 H298 M266 70 H298 M282 40 V80 M272 42 Q266 60 272 78 M292 42 Q298 60 292 78" stroke="#8a9099" stroke-width="1" fill="none"/>';
    s += '<g class="st-lb a"><path d="M282 80 L230 150 L250 150 Z" fill="#ff5fa2" opacity=".25"/><path d="M282 80 L330 150 L346 150 Z" fill="#38c6f4" opacity=".25"/></g><g class="st-lb b"><path d="M282 80 L280 150 L300 150 Z" fill="#ffd23f" opacity=".25"/><path d="M282 80 L210 140 L224 148 Z" fill="#3dff7a" opacity=".25"/></g>';
  } else {
    const face = lt === "rainbowlight" ? "url(#stRainbowH)" : "#fffbe0";
    s += '<path d="M282 80 L232 150 H332 Z" fill="' + (lt === "rainbowlight" ? "url(#stRainbowH)" : "#fff7c2") + '" opacity="' + (lt === "rainbowlight" ? ".22" : ".35") + '"/>';
    s += '<path d="M282 ' + (outdoor ? 20 : 0) + ' V30 Q282 36 288 38 L300 40" stroke="#9aa1ab" stroke-width="4" fill="none"/><circle cx="282" cy="30" r="4" fill="#8a9099"/><path d="M296 40 V52" stroke="#9aa1ab" stroke-width="4"/>';
    s += '<path d="M248 76 Q250 50 290 50 Q326 50 330 76 Z" fill="' + hous + '" stroke="#8a9099" stroke-width="2"/><ellipse cx="289" cy="77" rx="41" ry="7" fill="' + face + '" stroke="#b9c0c8" stroke-width="2"/>';
    s += '<g fill="#fff" opacity=".9"><circle cx="270" cy="77" r="3"/><circle cx="289" cy="78" r="3"/><circle cx="308" cy="77" r="3"/></g>';
  }
  return s;
}

function stBg(id, eq) {
  eq = eq || {};
  const more = stBgMore(id); if (more) return more;
  const wall = (w, lower, floor) => '<rect width="400" height="240" fill="' + w + '"/><rect y="150" width="400" height="72" fill="' + lower + '"/><path d="M0 150 H400" stroke="rgba(0,0,0,.12)" stroke-width="2"/><rect y="222" width="400" height="18" fill="' + floor + '"/><path d="M0 223 H400" stroke="rgba(0,0,0,.18)" stroke-width="2"/>';
  const clock = '<circle cx="128" cy="48" r="13" fill="#fff" stroke="#8a9099" stroke-width="2.5"/><path d="M128 48 V39 M128 48 L134 51" stroke="#333" stroke-width="2" stroke-linecap="round"/>';
  const doorSign = '<rect x="112" y="78" width="32" height="12" rx="2" fill="#e03a2f"/><text x="128" y="87" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" font-weight="900" fill="#fff">THEATRE</text>';
  if (id === "theatreblue") return wall("#b9d4ee", "#a5c4e2", "#c4ccd4") + clock + doorSign;
  if (id === "pinkwalls") return wall("#f8d3e3", "#f2bfd5", "#d9c9d1") + clock + doorSign;
  if (id === "sea") {
    let s = '<rect width="400" height="240" fill="url(#stSea)"/><rect y="222" width="400" height="18" fill="#e9d6a8"/>';
    [[30, 60, 1], [70, 150, -1], [200, 40, 1], [340, 150, -1]].forEach(([x, y, d]) => { s += '<g transform="translate(' + x + ' ' + y + ') scale(' + d + ' 1)"><ellipse rx="12" ry="7" fill="#ff8f3d"/><path d="M10 0 L20 -7 V7 Z" fill="#ff8f3d"/><circle cx="-6" cy="-2" r="1.6" fill="#222"/><path d="M-2 -6 V6" stroke="#fff" stroke-width="2"/></g>'; });
    [[110, 120], [116, 100], [124, 84], [360, 60], [366, 40]].forEach(([x, y], i) => { s += '<circle class="st-snow" style="animation-delay:-' + i + 's" cx="' + x + '" cy="' + y + '" r="' + (3 + i % 2) + '" fill="none" stroke="#dff6ff" stroke-width="1.5"/>'; });
    return s + '<path d="M14 222 Q8 196 18 176 Q26 196 20 222 M40 222 Q46 200 38 186" stroke="#2e9b55" stroke-width="5" fill="none" stroke-linecap="round"/>';
  }
  if (id === "starry") {
    let s = wall("#1c2250", "#171c42", "#2a2f4f");
    for (let i = 0; i < 34; i++) s += '<circle cx="' + ((i * 89) % 400) + '" cy="' + ((i * 37) % 145) + '" r="' + (i % 4 ? 1 : 1.8) + '" fill="#fff" opacity="' + (i % 3 ? 0.6 : 1) + '"/>';
    return s + '<path d="M120 40 a14 14 0 1 0 12 -16 a11 11 0 1 1 -12 16 Z" fill="#f4f1d8"/>';
  }
  if (id === "theatregreen") return wall("#b5dccb", "#9fcdb9", "#c2ccd0") + clock + doorSign;
  if (id === "beach")
  return '<rect width="400" height="240" fill="url(#stBeachSky)"/><circle cx="96" cy="64" r="26" fill="#fff3b0"/><rect y="150" width="400" height="44" fill="#2f9fd8"/><path d="M0 160 Q20 156 40 160 T80 160 T120 160 T160 160 T200 160 T240 160 T280 160 T320 160 T360 160 T400 160" stroke="#bfe8ff" stroke-width="2" fill="none"/><path d="M0 190 Q100 178 200 186 Q300 194 400 184 V240 H0 Z" fill="#f2d39b"/><path d="M0 222 H400" stroke="#e6c27f" stroke-width="2"/>';
  if (id === "city") {
    let s = '<rect width="400" height="240" fill="url(#stNight)"/>';
    [[30, 20], [70, 44], [120, 16], [180, 30], [240, 12], [300, 40], [360, 22], [210, 58], [96, 70]].forEach(([x, y]) => { s += '<circle cx="' + x + '" cy="' + y + '" r="1.4" fill="#fff"/>'; });
    s += '<circle cx="340" cy="44" r="14" fill="#f4f1d8"/><circle cx="346" cy="40" r="13" fill="#2a2a52"/>';
    s += '<path d="M134 200 V62 M134 62 l-3 -40 h6 z" stroke="#4a4f7a" stroke-width="5"/><ellipse cx="134" cy="70" rx="12" ry="7" fill="#4a4f7a"/><rect x="128" y="20" width="12" height="4" fill="#ff5fa2"/>';
    [[0, 120, 40], [38, 140, 34], [70, 104, 30], [150, 130, 42], [190, 96, 36], [228, 124, 40], [266, 108, 34], [298, 136, 38], [334, 116, 30], [362, 130, 40]].forEach(([x, y, w]) => {
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (222 - y) + '" fill="#2b3058"/>';
      for (let yy = y + 8; yy < 210; yy += 14) for (let xx = x + 6; xx < x + w - 6; xx += 10) if ((xx * 7 + yy * 3) % 5 < 2) s += '<rect x="' + xx + '" y="' + yy + '" width="4" height="6" fill="#ffd97a" opacity=".85"/>';
    });
    return s + '<rect y="222" width="400" height="18" fill="#2a2c33"/><path d="M0 231 H400" stroke="#d9d24a" stroke-width="2" stroke-dasharray="14 12"/>';
  }
  if (id === "snow") {
    let s = '<rect width="400" height="240" fill="url(#stSnowSky)"/><path d="M-20 200 L80 70 L130 128 L190 40 L290 170 L330 110 L420 200 Z" fill="#8fa6c4"/><path d="M80 70 L104 101 L92 98 L80 110 L68 96 L60 96 Z M190 40 L222 82 L206 78 L192 92 L178 76 L164 74 Z M330 110 L350 136 L338 132 L328 140 L318 128 Z" fill="#fff"/><path d="M0 196 Q100 184 200 192 Q300 200 400 190 V240 H0 Z" fill="#f4f8fc"/>';
    [[30, 40], [80, 120], [150, 20], [210, 140], [260, 60], [330, 30], [370, 100], [120, 80], [300, 120], [50, 170]].forEach(([x, y], i) => { s += '<circle class="st-snow" style="animation-delay:-' + (i * 0.7) + 's" cx="' + x + '" cy="' + y + '" r="2.2" fill="#fff"/>'; });
    return s;
  }
  if (id === "space") {
    let s = '<rect width="400" height="240" fill="url(#stSpace)"/>';
    for (let i = 0; i < 40; i++) s += '<circle cx="' + ((i * 97) % 400) + '" cy="' + ((i * 53) % 180) + '" r="' + (i % 4 ? 0.9 : 1.7) + '" fill="#fff" opacity="' + (i % 3 ? 0.6 : 1) + '"/>';
    s += '<circle cx="80" cy="60" r="26" fill="#ff8f6b"/><ellipse cx="80" cy="62" rx="44" ry="9" fill="none" stroke="#ffd2a8" stroke-width="4" transform="rotate(-16 80 62)"/><circle cx="340" cy="40" r="9" fill="#7fd3ff"/>';
    s += '<path d="M0 200 Q100 188 200 196 Q300 204 400 194 V240 H0 Z" fill="#9b98a6"/><ellipse cx="60" cy="222" rx="14" ry="4" fill="#85828f"/><ellipse cx="370" cy="214" rx="10" ry="3" fill="#85828f"/><ellipse cx="150" cy="232" rx="18" ry="4" fill="#85828f"/>';
    return s;
  }
  // station garage
  let s = '<rect width="400" height="240" fill="#dfe3ea"/>';
  const door = stDoor(eq.sdoor);
  if (door) s += door;
  else { s += '<rect x="150" y="26" width="250" height="196" fill="#c9cfd8"/>'; for (let y = 34; y < 222; y += 10) s += '<path d="M154 ' + y + ' H396" stroke="#b7bec9" stroke-width="2"/>'; }
  s += '<rect x="150" y="20" width="250" height="10" fill="#a9b1bd"/>';
  if (!eq.sboard) s += '<rect x="112" y="44" width="30" height="40" rx="3" fill="#fff" stroke="#b7bec9" stroke-width="2"/><path d="M117 54 H137 M117 62 H133 M117 70 H136" stroke="#c9cfd8" stroke-width="3"/>';
  if (!eq.scab) s += '<rect x="116" y="' + (eq.scoffee ? 94 : 112) + '" width="24" height="28" rx="3" fill="#1f7a4d"/><path d="M128 ' + (eq.scoffee ? 100 : 118) + ' V' + (eq.scoffee ? 116 : 134) + ' M120 ' + (eq.scoffee ? 108 : 126) + ' H136" stroke="#fff" stroke-width="4"/>';
  s += stStation(eq);
  s += '<rect y="222" width="400" height="18" fill="#9aa1a9"/><path d="M0 223 H400" stroke="#7d848d" stroke-width="2"/><path d="M160 232 H400" stroke="#ffd23f" stroke-width="3" stroke-dasharray="18 10"/>';
  return s;
}

function stBuddy(id) {
  const more = stBuddyMore(id); if (more) return more;
  if (id === "dog") return '<g transform="translate(128 182)"><path class="st-tail" d="M30 26 Q46 18 44 4" stroke="#b8783e" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="20" cy="30" rx="18" ry="12" fill="#c98a4b"/><rect x="6" y="30" width="7" height="12" rx="3" fill="#c98a4b"/><rect x="26" y="30" width="7" height="12" rx="3" fill="#c98a4b"/><circle cx="4" cy="14" r="12" fill="#c98a4b"/><ellipse cx="-4" cy="18" rx="7" ry="5" fill="#f2d3b0"/><circle cx="-10" cy="16" r="2.6" fill="#222"/><circle cx="2" cy="10" r="2" fill="#222"/><path d="M10 4 Q18 4 14 18 Q8 12 10 4 Z" fill="#8a552c"/><path d="M-6 22 q2 6 5 2" fill="#ff7aa0"/><rect x="0" y="22" width="12" height="4" rx="2" fill="#e03a2f"/></g>';
  if (id === "kiwi") return '<g transform="translate(130 192)"><path d="M14 24 L12 30 M8 30 H16 M24 24 L26 30 M22 30 H30" stroke="#c98a4b" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="20" cy="14" rx="20" ry="13" fill="#7a5532"/><path d="M6 10 q4 4 8 0 M14 16 q4 4 8 0 M24 8 q4 4 8 0" stroke="#5e3f22" stroke-width="2" fill="none"/><circle cx="2" cy="8" r="8" fill="#7a5532"/><circle cx="0" cy="6" r="1.8" fill="#111"/><path d="M-4 9 Q-22 18 -30 22" stroke="#e8d3a8" stroke-width="3" stroke-linecap="round" fill="none"/></g>';
  if (id === "cat") return '<g transform="translate(130 186)"><path class="st-tail" d="M34 34 Q50 30 46 14" stroke="#e08a2e" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="22" cy="28" rx="16" ry="12" fill="#f39a3a"/><circle cx="8" cy="14" r="11" fill="#f39a3a"/><path d="M0 8 L0 -4 L8 4 Z M16 8 L18 -4 L10 4 Z" fill="#f39a3a"/><circle cx="4" cy="13" r="1.8" fill="#222"/><circle cx="12" cy="13" r="1.8" fill="#222"/><path d="M6 18 q2 2 4 0" stroke="#222" stroke-width="1.2" fill="none"/><path d="M18 22 Q22 26 30 22 M16 30 Q22 34 32 30" stroke="#d97a1e" stroke-width="2" fill="none"/></g>';
  return "";
}

/* the full scene. opts.box sets a different viewBox (used for the home card and shop tiles). */
function stScene(eq, opts) {
  opts = opts || {};
  const vb = opts.box || "0 0 400 240";
  let s = '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"' + (opts.label ? ' role="img" aria-label="' + opts.label + '"' : ' aria-hidden="true"') + '>';
  if (!opts.noBg) s += stBg(eq.bg || "garage", eq) + (opts.noSky ? "" : stSky(eq.sky, "under"));
  if (!opts.noAmb) s += eq.role === "periop" ? stTheatre(eq) : stAmb(eq);
  if (!opts.noBuddy) s += stBuddy(eq.buddy) + stBird(eq.bird);
  if (!opts.noChar) s += '<g class="st-char" transform="translate(22 32) scale(0.43)"><g class="st-bob"><g class="st-tap">' + stChar(eq) + '</g></g></g>';
  if (!opts.noBg && !opts.noSky) s += stSky(eq.sky, "over");
  return s + "</svg>";
}
/* just the paramedic, cropped to a box in their own coordinates (for shop tiles) */
function stCharOnly(eq, box) {
  return '<svg viewBox="' + box + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + stChar(eq) + '</svg>';
}

/* shared pieces every station picture points at: the head photo, gradients and the ambulance outline */
function stDefsSvg(headSrc) {
  return '<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>' +
    '<image id="stHead" href="' + headSrc + '" width="170" height="212"/>' +
    '<linearGradient id="stNeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c6646"/><stop offset=".45" stop-color="#c7875f"/><stop offset="1" stop-color="#e09f7c"/></linearGradient>' +
    '<clipPath id="stBeanieClip"><path d="M35 58 Q34 -14 99 -16 Q166 -14 165 58 Z"/></clipPath>' +
    '<clipPath id="stRcapClip"><path d="M34 56 Q32 -12 100 -14 Q168 -12 166 56 Q100 40 34 56 Z"/></clipPath>' +
    '<clipPath id="stRmaskClip"><path d="M50 124 Q100 112 150 124 L146 166 Q100 186 54 166 Z"/></clipPath>' +
    '<clipPath id="stHawClip"><path d="' + TORSO + '"/></clipPath>' +
    '<clipPath id="stSurfClip"><path d="M198 148 C215 190 223 252 221 322 C219 392 211 426 198 432 C185 426 177 392 175 322 C173 252 181 190 198 148 Z"/></clipPath>' +
    '<clipPath id="stHeliClip"><path d="' + HELI_BODY + '"/></clipPath><clipPath id="stPlaneClip"><path d="' + PLANE_BODY + '"/></clipPath>' +
    '<clipPath id="stUJClip"><rect width="30" height="18"/></clipPath>' +
    '<clipPath id="stFlagClip"><rect width="60" height="36"/></clipPath>' +
    '<linearGradient id="stPounamu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd3a8"/><stop offset=".45" stop-color="#2f8a55"/><stop offset="1" stop-color="#17482b"/></linearGradient>' +
    '<pattern id="stCurls" patternUnits="userSpaceOnUse" width="16" height="16"><path d="M3 8 a5 5 0 1 1 5 5 M11 2 a4 4 0 1 1 4 4" stroke="#3a2a20" stroke-width="2" fill="none"/></pattern>' +
    '<clipPath id="stAmbClip"><path d="' + AMB_BODY + '"/></clipPath>' +
    '<linearGradient id="stGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1a8"/><stop offset=".45" stop-color="#f6c90e"/><stop offset="1" stop-color="#b8860b"/></linearGradient>' +
    '<linearGradient id="stGoldWide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1a8"/><stop offset=".35" stop-color="#f6c90e"/><stop offset=".7" stop-color="#d9a514"/><stop offset="1" stop-color="#a87a0a"/></linearGradient>' +
    '<linearGradient id="stChrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#b9c2cc"/><stop offset="1" stop-color="#6f7884"/></linearGradient>' +
    '<linearGradient id="stLens" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3d1e"/><stop offset="1" stop-color="#e2964a"/></linearGradient>' +
    '<linearGradient id="stRainbowH" x1="0" y1="0" x2="1" y2="0">' + RAINBOW6.map((c, i) => '<stop offset="' + (i / 5) + '" stop-color="' + c + '"/>').join("") + '</linearGradient>' +
    '<radialGradient id="stRainbowR">' + RAINBOW6.map((c, i) => '<stop offset="' + (i / 5) + '" stop-color="' + c + '"/>').join("") + '</radialGradient>' +
    '<linearGradient id="stGalaxy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b1446"/><stop offset=".5" stop-color="#4a2c82"/><stop offset="1" stop-color="#16a0b8"/></linearGradient>' +
    '<linearGradient id="stBeachSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8ff"/><stop offset="1" stop-color="#ffe2b0"/></linearGradient>' +
    '<linearGradient id="stNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#161a38"/><stop offset="1" stop-color="#3d2c66"/></linearGradient>' +
    '<linearGradient id="stSnowSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d2f5"/><stop offset="1" stop-color="#e8f3fb"/></linearGradient>' +
    '<linearGradient id="stSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ec4e8"/><stop offset="1" stop-color="#1d5f9e"/></linearGradient>' +
    '<linearGradient id="stSpace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07061a"/><stop offset="1" stop-color="#2a1a4d"/></linearGradient>' +
    '<pattern id="stCheck" patternUnits="userSpaceOnUse" width="20" height="20"><rect width="20" height="20" fill="#c8253a"/><rect width="10" height="20" fill="#1d1d24" opacity=".55"/><rect width="20" height="10" fill="#1d1d24" opacity=".55"/></pattern>' +
    '<linearGradient id="stSunset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d1f5e"/><stop offset=".45" stop-color="#c8507a"/><stop offset=".65" stop-color="#f0794a"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>' +
    '<linearGradient id="stSunriseG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a5c"/><stop offset=".5" stop-color="#ffc27a"/><stop offset="1" stop-color="#ffc27a" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="stVolcanoSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0a0a"/><stop offset="1" stop-color="#b3361b"/></linearGradient>' +
    Object.keys(V_CLIPS).map(k => '<clipPath id="' + k + '"><path d="' + V_CLIPS[k] + '"/></clipPath>').join("") +
    '<filter id="stBlur" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="5"/></filter>' +
    '</defs></svg>';
}


/* ================= the kit: credits, shop and station screen =================
   Paramedic only. Each app keeps its own credits and gear (storage key "station.<appId>.v1"). */
const KIT_COIN = '<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#f6c90e" stroke="#b8860b" stroke-width="1.5"/><circle cx="12" cy="12" r="7.6" fill="none" stroke="#fff3b0" stroke-width="1"/><path d="M6.3 12.6h3l1.4-3.2 2.4 6.2 1.5-3h3.1" fill="none" stroke="#7a5806" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const kitLoad = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const kitStore = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const fmt = n => Number(n).toLocaleString("en-NZ");
const $k = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// paramedic only: drop theatre items and the theatre slots
const PARA_ITEMS = ST_ITEMS.filter(it => it.role !== "periop");
// with roles on, periop students get the theatre, theatre gear and the shared gear (no vehicle, weather or garage extras)
let role = "para";
const PERIOP_HIDE = ["sky", "sdoor", "ssign", "sboard", "scab", "scoffee", "slounge"];
// periop can also use every place to park as an outdoor theatre (not the station garage), and the camel, its tune and stickers
const PERIOP_SHARED = ["camel", "mizmar", "hieroglyphs"];
function periopOk(it) { return it.role !== "para" || (it.slot === "bg" && it.id !== "garage") || PERIOP_SHARED.indexOf(it.id) >= 0; }
const PERIOP_ITEMS = ST_ITEMS.filter(it => periopOk(it) && PERIOP_HIDE.indexOf(it.slot) < 0);
function roleItems() { return role === "periop" ? PERIOP_ITEMS : PARA_ITEMS; }
const PERIOP_TABS = { para: "Periop", amb: "Theatre", scene: "Scene", station: "Extras" };
function tabName(k) { return (role === "periop" ? PERIOP_TABS : KIT_TABS)[k]; }
function roleTitle() { return role === "periop" ? (cfg.periopTitle || "Your theatre") : cfg.title; }
const PERIOP_FIRST = ["theatrecap", "heartcap", "rainbowcap", "loupes", "surgmask", "n95", "rainbowmask", "theatrescrubs", "gown", "leadapron", "scrubpants", "clogs", "rainbowclogs", "shoecovers", "forceps", "tray"];
const KIT_TABS = { para: "Paramedic", amb: "Vehicle", scene: "Scene", station: "Station" };
const KIT_ROLE_CSS =
  ".stk-role { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; margin: 0 0 12px; border-radius: 999px; background: var(--surface, #ffffff); border: 1.5px solid var(--line, #e3e0ea); max-width: 320px; }" +
  ".stk-role button { padding: 8px 6px; border: 0; border-radius: 999px; background: transparent; color: var(--muted, #6b6878); font: inherit; font-weight: 700; cursor: pointer; }" +
  ".stk-role button[aria-checked=\"true\"] { background: var(--ink, #1d1b24); color: var(--surface, #ffffff); }" +
  ".stk-ask { padding: 14px 14px 12px; border-top: 1.5px solid var(--line, #e3e0ea); background: color-mix(in srgb, var(--haem, #5b2ea6) 10%, var(--surface, #ffffff)); }" +
  ".stk-ask[hidden] { display: none; }" +
  ".stk-ask p { margin: 0 0 10px; font-weight: 700; font-size: 1.05rem; }" +
  ".stk-ask-btns { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; }" +
  ".stk-ask-btns button { min-width: 0; padding: 11px 4px; font: inherit; font-size: clamp(0.85rem, 4vw, 1rem); overflow-wrap: anywhere; font-weight: 700; border-radius: 12px; border: 1.5px solid var(--line, #e3e0ea); background: var(--surface, #ffffff); color: var(--ink, #1d1b24); cursor: pointer; }";
const KIT_CROP = {
  hair: "-14 -72 228 300", hat: "-12 -78 224 196", eyes: "22 34 156 104", mask: "22 70 156 130", top: "12 176 176 160", legs: "24 300 152 148",
  feet: "26 384 148 60", laces: "26 384 148 60", neck: "34 180 132 136", taonga: "44 192 112 112", music: "-10 160 230 230",
  hand: "56 150 182 290", gloves: "-4 248 208 100", back: "-36 140 272 310", face: "30 64 140 110", beard: "22 76 158 140", ears: "4 110 58 58", teeth: "70 112 64 64", badge: "96 214 68 68"
};
const KIT_AMB_BOX = "156 12 248 216";

let cfg = { appId: "app", title: "Your station", backPay: null };
let KEY = "station.app.v1", wallet = null, kitReady = false;
let tab = "para", trying = null, roundCredits = 0, hidden = true, homeEls = [];

function owns(id) { const it = ST_BY_ID[id]; if (!it || it.consumable) return false; if (it.badge) return wallet.badges.indexOf(id) >= 0; return it.price === 0 || wallet.own.indexOf(id) >= 0; }
function eq() { return wallet.eq; }
function save() { kitStore(KEY, JSON.stringify(wallet)); }

function loadWallet() {
  wallet = { c: 0, e: 0, own: [], eq: {}, bp: 0 };
  try { const w = JSON.parse(kitLoad(KEY) || "null"); if (w && typeof w === "object") wallet = Object.assign(wallet, w); } catch (e) {}
  if (!Array.isArray(wallet.own)) wallet.own = [];
  if (!Array.isArray(wallet.badges)) wallet.badges = [];
  wallet.fz = Math.max(0, Math.round(wallet.fz || 0));
  // the Santa hat and beard used to share the id "santa", so the shop only ever sold the beard: move it to its own id
  if (!wallet.santaFix) {
    if (wallet.own.indexOf("santa") >= 0) wallet.own = wallet.own.map(id => id === "santa" ? "santabeard" : id);
    [wallet.eq].concat(wallet.eqs ? Object.keys(wallet.eqs).map(k => wallet.eqs[k]) : []).forEach(e => { if (e && (e.beard === "santa" || e.face === "santa")) { e.beard = "santabeard"; if (e.face === "santa") e.face = null; } if (e && e.hat === "santa") e.hat = null; });
    wallet.santaFix = 1;
  }
  // Six Step's first Romanian set used other ids for the bear, pelican and title: move them to the shared set's ids
  const RO_OLD = { bear: "robear", bird_pelican: "ropelican", rotitle: "title_noroc" };
  if (wallet.own.some(id => RO_OLD[id])) {
    wallet.own = Array.from(new Set(wallet.own.map(id => RO_OLD[id] || id)));
    [wallet.eq].concat(wallet.eqs ? Object.keys(wallet.eqs).map(k => wallet.eqs[k]) : []).forEach(e => {
      if (!e) return;
      if (e.buddy === "bear") e.buddy = "robear";
      if (e.bird === "bird_pelican") { e.bird = null; if (!e.buddy) e.buddy = "ropelican"; }
      if (e.title === "rotitle") e.title = "title_noroc";
    });
  }
  // the korowai has left the shop: give back what it cost
  if (wallet.own.indexOf("korowai") >= 0) { wallet.own = wallet.own.filter(id => id !== "korowai"); wallet.c += 250; wallet.refund = 250; }
  // the ie blouse has left the shop too: give back what it cost and take it off
  if (wallet.own.indexOf("ie") >= 0) {
    wallet.own = wallet.own.filter(id => id !== "ie"); wallet.c += 150; wallet.refundIe = 150;
    [wallet.eq].concat(wallet.eqs ? Object.keys(wallet.eqs).map(k => wallet.eqs[k]) : []).forEach(e => { if (e && e.top === "ie") e.top = null; });
  }
  // Romanian items bought under an older id keep working under the shared id
  if (wallet.own.some(id => RO_OLD_IDS[id])) {
    wallet.own = wallet.own.map(id => RO_OLD_IDS[id] || id).filter((id, i, a) => a.indexOf(id) === i);
    [wallet.eq].concat(wallet.eqs ? Object.keys(wallet.eqs).map(k => wallet.eqs[k]) : []).forEach(e => {
      if (!e) return;
      Object.keys(e).forEach(k => { const to = RO_OLD_IDS[e[k]]; if (!to) return;
        if (k === "bird") { delete e.bird; if (!e.buddy) e.buddy = to; } else e[k] = to; });
    });
  }
  if (cfg.roles) {
    if (!wallet.eqs || typeof wallet.eqs !== "object") wallet.eqs = {};
    if (!wallet.eqs.para && wallet.eq && Object.keys(wallet.eq).length) wallet.eqs.para = wallet.eq;
    wallet.eqs.para = fixEq(wallet.eqs.para, "para");
    wallet.eqs.periop = fixEq(wallet.eqs.periop, "periop");
    role = wallet.role === "periop" ? "periop" : "para";
    wallet.eq = wallet.eqs[role];
    return;
  }
  const e = Object.assign({}, ST_DEFAULT, wallet.eq || {});
  e.role = "para";
  if (e.face && ST_BY_ID[e.face] && ST_BY_ID[e.face].slot === "beard") { if (!e.beard) e.beard = e.face; e.face = null; }
  Object.keys(e).forEach(slot => {
    if (slot === "role") return;
    const it = e[slot] && ST_BY_ID[e[slot]];
    if (e[slot] && (!it || it.role === "periop")) e[slot] = ST_DEFAULT[slot] || null;
  });
  wallet.eq = e;
}
// an outfit for one role: defaults filled in, and anything that belongs to the other role (or has left the shop) put back
function fixEq(eq, r) {
  const d = r === "periop" ? ST_DEFAULT_PERIOP : ST_DEFAULT;
  const e = Object.assign({}, d, eq || {});
  e.role = r;
  if (e.face && ST_BY_ID[e.face] && ST_BY_ID[e.face].slot === "beard") { if (!e.beard) e.beard = e.face; e.face = null; }
  Object.keys(e).forEach(slot => {
    if (slot === "role") return;
    const it = e[slot] && ST_BY_ID[e[slot]];
    if (e[slot] && (!it || (it.role && it.role !== r && !(r === "periop" && periopOk(it))) || (r === "periop" && PERIOP_HIDE.indexOf(it.slot) >= 0))) e[slot] = d[slot] || null;
  });
  return e;
}
function setRole(r, quiet) {
  if (!cfg.roles || !kitReady) return;
  r = r === "periop" ? "periop" : "para";
  const switched = r !== role || !wallet.role;
  role = r; wallet.role = r; wallet.eq = wallet.eqs[r]; trying = null;
  save();
  paintRoleBits();
  if (!$k("stkOverlay").hidden) { paintStage(); paintShop(); }
  paintHome();
  changed();
  if (switched && !quiet) toast(r === "periop" ? "Switched to periop. Your paramedic outfit is saved." : "Switched to paramedic. Your periop outfit is saved.");
}
function paintRoleBits() {
  if (!cfg.roles) return;
  document.querySelectorAll(".stk-tab").forEach(b => { b.textContent = tabName(b.dataset.tab); });
  document.querySelectorAll(".stk-role button").forEach(b => b.setAttribute("aria-checked", b.dataset.role === role ? "true" : "false"));
  const t = $k("stkTitle"); if (t) t.textContent = roleTitle();
}

/* ---------- earning ---------- */
let popTimer = null;
function pop(n) {
  const el = $k("stkPop"); if (!el) return;
  $k("stkPopN").textContent = "+" + n;
  el.classList.remove("show"); void el.offsetWidth; el.classList.add("show");
  clearTimeout(popTimer); popTimer = setTimeout(() => el.classList.remove("show"), 1500);
}
let toastTimer = null;
function toast(msg) {
  const t = $k("stkToast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}
function earn(n, why) {
  if (!kitReady) return;
  n = Math.round(n || 0);
  if (n <= 0) return;
  wallet.c += n; wallet.e += n; roundCredits += n;
  save(); pop(n);
  if (why) toast("+" + n + " credits " + why + ".");
  paintCredits(); paintHome();
}
function paintCredits() {
  document.querySelectorAll(".stk-credits").forEach(el => { el.textContent = fmt(wallet.c); });
  const rk = $k("stkRank"), ti = wallet && ST_BY_ID[wallet.eq.title];
  if (rk) { rk.hidden = !ti; if (ti) { rk.textContent = ti.name; rk.style.background = ti.col; } }
}

/* ---------- shop ---------- */
function eqWith(id) { const e = Object.assign({}, wallet.eq); if (id) e[ST_BY_ID[id].slot] = id; return e; }
function slotTab(slot) { const t = ST_SLOTS[slot].tab; return t === "theatre" ? (role === "periop" ? "amb" : null) : t; }
const FULL_TILES = ["bg", "buddy", "sky", "sdoor", "ssign", "sboard", "scab", "scoffee", "slounge"];
const STATION_BOX = { sdoor: "150 0 250 150", ssign: "188 14 180 108", sboard: "84 20 90 54", scab: "80 70 110 66", scoffee: "62 120 160 96", slounge: "-16 140 150 90" };
function preview(id, slot) {
  const it = id && ST_BY_ID[id];
  if (slot === "horn") return hornArt(id);
  if (slot === "title") return titleArt(it);
  if (slot === "freeze") return freezeArt();
  const e = id ? eqWith(id) : Object.assign({}, wallet.eq, { [slot]: null });
  const t = slotTab(slot);
  if (slot === "flag" && id) return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -10 72 56" aria-hidden="true">' + stFlagArt(id) + '</svg>';
  if (t === "para") {
    if (slot === "laces") { const f = ST_BY_ID[e.feet]; if (!f || !f.laces) e.feet = "boots"; }
    return stCharOnly(e, (it && it.crop) || KIT_CROP[slot] || "-30 -70 260 520");
  }
  if (t === "amb") return stScene(e, { box: KIT_AMB_BOX, noBg: true, noChar: true, noBuddy: true });
  if (t === "station") return stScene(Object.assign({}, e, { bg: "garage", sky: null }), { box: STATION_BOX[slot] || "0 0 400 240", noAmb: true, noChar: true, noBuddy: true });
  if (slot === "buddy") return stScene(e, { box: "96 146 106 92", noAmb: true, noChar: true });
  if (slot === "bird") return stScene(Object.assign({}, e, { buddy: null }), { box: id ? ST_BY_ID[id].box : "100 16 104 104", noAmb: true, noChar: true });
  return stScene(e, { noChar: true, noBuddy: true });
}
function paintStage() {
  const e = trying ? eqWith(trying) : Object.assign({}, wallet.eq);
  if (tab === "station" && role !== "periop") e.bg = "garage";
  $k("stkStage").innerHTML = stScene(e, { label: role === "periop" ? "Your periop tech in theatre" : "Your paramedic and vehicle" });
  const bar = $k("stkBuy");
  $k("stkOverlay").classList.toggle("buying", !!trying);
  if (!trying) { bar.hidden = true; return; }
  const it = ST_BY_ID[trying], t = slotTab(it.slot);
  const box = t === "para" ? "0 2 140 232" : t === "amb" ? "150 10 254 222" : t === "station" ? "86 0 314 224" : it.slot === "buddy" ? "70 110 200 125" : "0 0 400 240";
  const pv = $k("stkBuyPv"), bx = box.split(" ").map(Number);
  if (["horn", "title", "freeze"].indexOf(it.slot) >= 0) { pv.style.aspectRatio = "1 / 1"; pv.innerHTML = preview(it.id, it.slot); }
  else { pv.style.aspectRatio = bx[2] + " / " + bx[3]; pv.innerHTML = stScene(e, { box: box }); }
  const short = it.price - wallet.c;
  bar.hidden = false;
  $k("stkBuyName").textContent = it.name;
  $k("stkBuyPrice").textContent = it.badge ? "Earned, not bought" : fmt(it.price) + " credits";
  const btn = $k("stkBuyBtn");
  if (it.badge) { btn.disabled = true; btn.textContent = "Earn it in the app"; $k("stkBuyNote").textContent = badgeHow(it.id); return; }
  btn.disabled = short > 0;
  btn.textContent = short > 0 ? fmt(short) + " more credits needed" : it.consumable ? "Buy" : "Buy and wear";
  const laceNote = it.slot === "laces" && !(ST_BY_ID[wallet.eq.feet] || {}).laces;
  const rideNote = t === "amb" && role !== "periop" && VEH_SLOTS[e.vehicle] && ["lights", "decal", "roof", "wheels"].indexOf(it.slot) >= 0 && VEH_SLOTS[e.vehicle].indexOf(it.slot) < 0;
  $k("stkBuyNote").textContent = it.consumable ? "Covers one missed day so your streak keeps going. You have " + wallet.fz + "." : it.slot === "horn" ? "Tap the picture to hear it." : laceNote ? "Laces show on boots and sneakers." : rideNote ? "This shows on the road ambulance." : short > 0 ? "Trying it on. Keep learning to earn the rest." : "Trying it on.";
}
function paintShop() {
  document.querySelectorAll(".stk-tab").forEach(b => { const on = b.dataset.tab === tab; b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1; });
  const box = $k("stkShop");
  box.innerHTML = "";
  const ride = wallet.eq.vehicle || "roadamb";
  if (tab === "station" && role !== "periop") { const p = document.createElement("p"); p.className = "stk-note"; p.textContent = "These show at your station garage (Scene tab, Station garage)."; box.appendChild(p); }
  const items = roleItems();
  Object.keys(ST_SLOTS).filter(slot => slotTab(slot) === tab && items.some(it => it.slot === slot) && (slot !== "freeze" || cfg.streakFreeze)).forEach(slot => {
    const S = ST_SLOTS[slot];
    const h = document.createElement("h3");
    h.className = "stk-slot";
    const sup = VEH_SLOTS[ride] || VEH_SLOTS.roadamb;
    h.textContent = (role === "periop" && S.periopLabel ? S.periopLabel : S.label) + (["lights", "decal", "roof", "wheels"].indexOf(slot) >= 0 && sup.indexOf(slot) < 0 && role !== "periop" ? " (not on this ride)" : slot === "horn" ? " (tap the picture to hear it)" : "");
    const grid = document.createElement("div");
    grid.className = "stk-grid";
    const rank = it => PERIOP_FIRST.indexOf(it.id) >= 0 ? (role === "periop" ? -1 : 1) : 0;
    const ids = ((S.need && !(role === "periop" && (slot === "vehicle" || slot === "horn"))) || slot === "freeze" ? [] : ["none:" + slot]).concat(items.filter(it => it.slot === slot).sort((a, b) => rank(a) - rank(b)).map(it => it.id));
    ids.forEach(id => {
      const none = id.indexOf("none:") === 0, it = none ? null : ST_BY_ID[id];
      const wearing = none ? !wallet.eq[slot] : wallet.eq[slot] === id, own = none || owns(id);
      const b = document.createElement("button");
      b.type = "button";
      const locked = !none && it.badge && !own;
      b.className = "stk-item" + (wearing ? " wearing" : "") + (own ? " owned" : "") + (trying === id ? " trying" : "") + (locked ? " locked" : !own && it.price > wallet.c ? " dear" : "");
      const pv = document.createElement("span");
      pv.className = "stk-pv" + (FULL_TILES.indexOf(slot) >= 0 ? " full" : "");
      pv.innerHTML = preview(none ? null : id, slot);
      const nm = document.createElement("span"); nm.className = "stk-name"; nm.textContent = none ? "None" : it.name;
      const tg = document.createElement("span"); tg.className = "stk-tag";
      if (!none && it.consumable) { tg.innerHTML = KIT_COIN; tg.append(" " + fmt(it.price) + " · you have " + wallet.fz); }
      else if (locked) tg.textContent = "Locked";
      else if (wearing) tg.textContent = slot === "bg" ? "Here now" : (slot === "buddy" || slot === "bird" || slot === "sky" || slot === "title" || slotTab(slot) === "amb" || slotTab(slot) === "station") ? "On" : "Wearing";
      else if (own) tg.textContent = none ? "Take off" : "Owned";
      else { tg.innerHTML = KIT_COIN; tg.append(" " + fmt(it.price)); }
      b.append(pv, nm, tg);
      b.setAttribute("aria-label", (none ? "No " + S.label.toLowerCase() : it.name) + ", " + (locked ? "locked badge, " + badgeHow(id) : !none && it.consumable ? fmt(it.price) + " credits, you have " + wallet.fz : wearing ? "in use" : own ? "owned, tap to use" : fmt(it.price) + " credits, tap to try"));
      b.setAttribute("aria-pressed", wearing ? "true" : "false");
      b.addEventListener("click", () => pick(id, slot));
      grid.appendChild(b);
    });
    box.append(h, grid);
    if (slot === "decal" && (owns("plate") || trying === "plate")) {
      const row = document.createElement("label"); row.className = "stk-plate";
      row.innerHTML = "Your number plate <input maxlength=\"6\" autocomplete=\"off\" spellcheck=\"false\" aria-label=\"Number plate, up to 6 letters and numbers\"><span class=\"stk-note\">Up to 6 letters and numbers</span>";
      const inp = row.querySelector("input"); inp.value = plateText();
      inp.addEventListener("input", () => { const v = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6); if (inp.value !== v) inp.value = v; wallet.plate = v || "MEDIC1"; save(); paintStage(); paintHome(); });
      box.appendChild(row);
    }
  });
}
function pick(id, slot) {
  if (id.indexOf("none:") === 0) { wallet.eq[slot] = null; trying = null; save(); }
  else if (owns(id)) { wallet.eq[slot] = id; trying = null; save(); }
  else trying = trying === id ? null : id;
  if (slot === "horn" && id.indexOf("none:") !== 0) hornPlay(id);
  paintStage(); paintShop(); paintHome(); changed();
}
function buy() {
  const it = trying && ST_BY_ID[trying];
  if (!it || it.badge || wallet.c < it.price || owns(it.id)) return;
  if (it.consumable) { wallet.c -= it.price; wallet.fz += 1; save(); paintCredits(); paintStage(); paintShop(); paintHome(); toast("Streak freeze ready. You have " + wallet.fz + "."); return; }
  wallet.c -= it.price; wallet.own.push(it.id); wallet.eq[it.slot] = it.id; trying = null;
  save(); paintCredits(); paintStage(); paintShop(); paintHome();
  toast("Sweet as! " + it.name + (it.slot === "bg" ? " unlocked." : " is yours."));
  changed();
}

/* ---------- badges ---------- */
const BADGE_HOW = { badge_first: "Finish your first round.", badge_ten: "Finish 10 rounds.", badge_weak: "Clear something you got wrong before.", badge_all: "Finish every section." };
function badgeHow(id) { return (cfg.badgeHow && cfg.badgeHow[id]) || BADGE_HOW[id] || "Earn it in the app."; }
function unlock(id, quiet) {
  const it = ST_BY_ID[id];
  if (!kitReady || !it || !it.badge || wallet.badges.indexOf(id) >= 0) return false;
  wallet.badges.push(id);
  if (!wallet.eq.badge) wallet.eq.badge = id;
  save();
  if (!quiet) toast("New badge: " + it.name + ". It's on your paramedic now.");
  changed();
  paintHome(); if (!$k("stkOverlay").hidden) { paintStage(); paintShop(); }
  return true;
}
/* the paramedic's head and shoulders in their gear, for the host app's own pictures */
function avatar(box) {
  if (!kitReady) return "";
  return '<svg viewBox="' + (box || "-20 -46 240 240") + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Your lecturer">' + stChar(wallet.eq) + '</svg>';
}

/* ---------- full-screen station ---------- */
let lastFocus = null;
function open() {
  if (!kitReady) return;
  lastFocus = document.activeElement;
  trying = null;
  const o = $k("stkOverlay");
  o.hidden = false;
  document.documentElement.classList.add("stk-lock");
  paintCredits(); paintStage(); paintShop();
  o.scrollTop = 0;
  $k("stkBack").focus();
}
function changed() { try { document.dispatchEvent(new CustomEvent("stationchange")); } catch (e) {} }
function close() {
  const o = $k("stkOverlay");
  if (!o || o.hidden) return;
  o.hidden = true; o.classList.remove("buying"); trying = null;
  document.documentElement.classList.remove("stk-lock");
  paintHome();
  changed();
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

/* ---------- small bar for the host's home screen ---------- */
function goal() {
  const left = roleItems().filter(it => it.price > 0 && !it.consumable && !it.badge && !owns(it.id)).sort((a, b) => a.price - b.price);
  if (!left.length) return null;
  return left.find(it => it.id === (role === "periop" ? "rainbowcap" : "rainbowlaces")) || left.find(it => it.price > wallet.c) || left[left.length - 1];
}
function homeNote() {
  const g = goal();
  const canBuy = roleItems().some(it => it.price > 0 && !it.consumable && !it.badge && !owns(it.id) && it.price <= wallet.c);
  if (!wallet.e) return "Earn credits as you learn, then spend them on gear. Start with " + (role === "periop" ? "a rainbow scrub cap." : "rainbow laces.");
  if (!g) return "You've got the lot. Legend.";
  if (canBuy && g.price <= wallet.c) return "You can afford the " + g.name.toLowerCase() + " now.";
  if (canBuy) return "You've got enough for something new. Have a look.";
  return fmt(g.price - wallet.c) + " more credits for the " + g.name.toLowerCase() + ".";
}
function mountHome(el) {
  if (typeof el === "string") el = document.querySelector(el);
  if (!el || !kitReady) return;
  el.classList.add("stk-home");
  el.innerHTML = '<button type="button" class="stk-hscene" aria-label="Open ' + esc(cfg.title.toLowerCase()) + '"></button>' +
    '<div class="stk-hbar"><button type="button" class="stk-hopen"><span class="stk-htitle">' + esc(cfg.title) + '</span><span class="stk-hrank" hidden></span><span class="stk-hnote"></span></button>' +
    '<span class="stk-pill">' + KIT_COIN + '<b class="stk-credits">0</b></span><button type="button" class="stk-hhide"></button></div>' +
    (cfg.roles ? '<div class="stk-ask" hidden><p>Which course are you in?</p><div class="stk-ask-btns"><button type="button" data-role="para">Paramedicine</button><button type="button" data-role="periop">Perioperative</button></div></div>' : '');
  el.querySelectorAll(".stk-ask button").forEach(b => b.addEventListener("click", () => {
    setRole(b.dataset.role, true);
    toast("Sorted. You can switch any time in " + (b.dataset.role === "periop" ? "your theatre." : "your station."));
  }));
  el.querySelector(".stk-hscene").addEventListener("click", open);
  el.querySelector(".stk-hopen").addEventListener("click", open);
  el.querySelector(".stk-hhide").addEventListener("click", () => { hidden = !hidden; kitStore(KEY + ".hidden", hidden ? "1" : "0"); paintHome(); });
  if (homeEls.indexOf(el) < 0) homeEls.push(el);
  paintHome();
}
function paintHome() {
  homeEls.forEach(el => {
    if (!el.isConnected) return;
    el.classList.toggle("collapsed", hidden);
    const sc = el.querySelector(".stk-hscene");
    sc.hidden = hidden;
    sc.innerHTML = hidden ? "" : stScene(wallet.eq, { box: "0 26 400 200" });
    const hb = el.querySelector(".stk-hhide");
    hb.textContent = hidden ? "Show" : "Hide";
    hb.setAttribute("aria-expanded", hidden ? "false" : "true");
    el.querySelector(".stk-hnote").textContent = homeNote();
    const tt = el.querySelector(".stk-htitle"); if (tt) tt.textContent = roleTitle();
    const ask = el.querySelector(".stk-ask"); if (ask) ask.hidden = !!wallet.role;
    const op = el.querySelector(".stk-hscene"); if (op) op.setAttribute("aria-label", "Open " + roleTitle().toLowerCase());
    const rk = el.querySelector(".stk-hrank"), ti = ST_BY_ID[wallet.eq.title];
    rk.hidden = !ti; if (ti) { rk.textContent = ti.name; rk.style.color = ti.col; }
  });
  paintCredits();
}

/* ---------- set up ---------- */
const KIT_HTML = () =>
  stDefsSvg(ST_HEAD) +
  '<div class="stk-pop" id="stkPop" aria-hidden="true">' + KIT_COIN + '<b id="stkPopN">+3</b></div>' +
  '<div class="stk-toast" id="stkToast" role="status" aria-live="polite"></div>' +
  '<div class="stk-overlay" id="stkOverlay" hidden role="dialog" aria-modal="true" aria-labelledby="stkTitle"><div class="stk-wrap">' +
  '<div class="stk-head"><button type="button" class="stk-back" id="stkBack">← Back</button><span class="stk-pill">' + KIT_COIN + '<b class="stk-credits">0</b> credits</span></div>' +
  '<h2 class="stk-title" id="stkTitle">' + esc(roleTitle()) + '</h2><span class="stk-rank" id="stkRank" hidden></span>' +
  (cfg.roles ? '<div class="stk-role" role="radiogroup" aria-label="Your course"><button type="button" role="radio" data-role="para" aria-checked="false">Paramedic</button><button type="button" role="radio" data-role="periop" aria-checked="false">Periop</button></div>' : '') +
  '<div class="stk-stage" id="stkStage"></div>' +
  '<div class="stk-tabs" id="stkTabs" role="tablist" aria-label="Shop">' + Object.keys(KIT_TABS).map(k => '<button type="button" class="stk-tab" role="tab" data-tab="' + k + '">' + tabName(k) + '</button>').join("") + '</div>' +
  '<div id="stkShop" role="tabpanel"></div>' +
  '<details class="stk-how"><summary>How credits work</summary><p>' + esc(cfg.howText) + '</p><p>Tap anything to try it on before you buy. Credits and gear are saved on this device.</p></details>' +
  '</div>' +
  '<div class="stk-buy" id="stkBuy" hidden aria-live="polite"><span class="stk-bpv" id="stkBuyPv" aria-hidden="true"></span>' +
  '<div><p class="stk-bname" id="stkBuyName"></p><span class="stk-bprice">' + KIT_COIN + '<span id="stkBuyPrice"></span></span><p class="stk-bnote" id="stkBuyNote"></p></div>' +
  '<div class="stk-bact"><button type="button" class="stk-primary" id="stkBuyBtn">Buy and wear</button><button type="button" id="stkBuyCancel">Not now</button></div></div>' +
  '</div>';

function init(options) {
  if (kitReady) return api;
  cfg = Object.assign(cfg, options || {});
  if (!cfg.howText) cfg.howText = "You earn credits as you practise. Spend them here on gear for your paramedic and your vehicle.";
  KEY = "station." + String(cfg.appId).replace(/[^a-z0-9_-]/gi, "") + ".v1";
  loadWallet();
  hidden = kitLoad(KEY + ".hidden") !== "0";
  const st = document.createElement("style"); st.id = "stkStyle"; st.textContent = KIT_CSS + (cfg.roles ? KIT_ROLE_CSS : ""); document.head.appendChild(st);
  const holder = document.createElement("div"); holder.id = "stkRoot"; holder.innerHTML = KIT_HTML(); document.body.appendChild(holder);
  $k("stkBack").addEventListener("click", close);
  document.querySelectorAll(".stk-role button").forEach(b => b.addEventListener("click", () => setRole(b.dataset.role)));
  $k("stkStage").addEventListener("click", ev => {
    const ch = ev.target.closest && ev.target.closest(".st-char");
    if (ch && typeof cfg.charTap === "function") { const tg = ch.querySelector(".st-tap"); if (tg) { tg.classList.remove("talk"); void tg.getBoundingClientRect(); tg.classList.add("talk"); } try { cfg.charTap(); } catch (e) {} return; }
    const t = trying && ST_BY_ID[trying]; hornPlay(t && t.slot === "horn" ? t.id : wallet.eq.horn);
  });
  $k("stkBuyBtn").addEventListener("click", buy);
  $k("stkBuyCancel").addEventListener("click", () => { trying = null; paintStage(); paintShop(); });
  document.querySelectorAll(".stk-tab").forEach(b => b.addEventListener("click", () => { tab = b.dataset.tab; trying = null; paintStage(); paintShop(); }));
  $k("stkTabs").addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const keys = Object.keys(KIT_TABS);
    tab = keys[(keys.indexOf(tab) + (e.key === "ArrowRight" ? 1 : keys.length - 1)) % keys.length];
    trying = null; paintStage(); paintShop();
    document.querySelector('.stk-tab[data-tab="' + tab + '"]').focus();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  kitReady = true;
  paintRoleBits();
  // one-off welcome credits for what a student already did in this app before the station existed
  if (!wallet.bp) {
    let n = 0;
    try { n = Math.max(0, Math.round(typeof cfg.backPay === "function" ? cfg.backPay() : 0)); } catch (e) { n = 0; }
    wallet.bp = 1; wallet.c += n; wallet.e += n; save();
    if (n) setTimeout(() => toast("Welcome to your station. You've got " + fmt(n) + " credits for the work you've already done."), 1200);
  }
  if (wallet.refund) { const r = wallet.refund; delete wallet.refund; save(); setTimeout(() => toast("The korowai has left the shop, so you've got your " + fmt(r) + " credits back."), 1400); }
  if (wallet.refundIe) { const r = wallet.refundIe; delete wallet.refundIe; save(); setTimeout(() => toast("The ie blouse has left the shop, so you've got your " + fmt(r) + " credits back."), wallet.refund ? 4200 : 1400); }
  paintCredits();
  return api;
}

const api = {
  init: init,
  earn: earn,
  open: open,
  close: close,
  mountHome: mountHome,
  startRound: () => { roundCredits = 0; },
  roundCredits: () => roundCredits,
  balance: () => (wallet ? wallet.c : 0),
  unlock: unlock,
  badges: () => (wallet ? wallet.badges.slice() : []),
  streakFreezes: () => (wallet ? wallet.fz : 0),
  useStreakFreeze: () => { if (!wallet || wallet.fz < 1) return false; wallet.fz -= 1; save(); return true; },
  avatar: avatar,
  role: () => role,
  setRole: r => setRole(r),
  refresh: () => { if (kitReady) { paintHome(); if (!$k("stkOverlay").hidden) { paintStage(); paintShop(); } } },
  isOpen: () => { const o = $k("stkOverlay"); return !!o && !o.hidden; }
};
window.Station = api;

})();

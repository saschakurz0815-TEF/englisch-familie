/* Service Worker der Online-Fassung: macht die App nach dem ersten Laden offline nutzbar.
 * tools/build-site.js ersetzt die Zeile BUILD durch Version und Dateilisten. Ohne Build ist die Liste leer und der Worker tut nichts.
 * Zwischengespeichert werden nur Dateien aus diesen Listen, und zwar genau so, wie sie auf dem Server liegen (in der
 * Familienfassung also verschlüsselt). Passwort, Schlüssel und der Abgleich mit GitHub laufen am Worker vorbei. */
'use strict';
var BUILD = {"version":"2026-12-31-b96f7d4a0a","core":[["index.html","1533df68c035bd99"],["d/m.bin","cbf349b3a252c1c7"],["d/bc377370d815.bin","ba176ec07897c7f1"],["d/15f9170fedd3.bin","a64c0d55cb4052e2"],["d/c6553d75acb0.bin","32f8a016c2818963"],["d/5c8adb4bd32e.bin","aa4bcb81b54881aa"],["d/681f3a1fa230.bin","3b4f984b271a68f4"],["d/543bfe793fc3.bin","dc7b5426cf00af4e"],["d/a0df46f59997.bin","c3ba1a7e57fc0cdc"],["d/ca093430fdc6.bin","9edd72fad654c228"],["d/b700bd657a5b.bin","1e26f5e5033b7df6"],["d/fd84640b33fa.bin","a491ca909bf97c49"],["d/a3da0eef69c7.bin","5c02b914ae8aea61"],["d/ab06e1f44ce5.bin","0101b37c62555f17"],["d/a5a482fac09d.bin","bd0df968ccdfa257"],["d/fa98518f3257.bin","9d6858bb6a235c32"],["d/b2465def3299.bin","ee5aec71b647e602"],["d/400350fdaa48.bin","ff781251ec7c63b7"],["d/73cc87e93a70.bin","d23927c44cbedd8e"],["d/66f3e74cd1c7.bin","cbe10f0db95eaad9"],["d/e8c93f162fa6.bin","87436f6d4b963cba"],["d/0c40298737fc.bin","a0900ee5b7032995"],["d/c7d282c6ddee.bin","3a25347f73bbc778"],["d/3f24e92053f9.bin","01179bb9e7a95f76"],["d/050fc3d92b29.bin","ba525386e971688f"],["d/d5e0f6929f9c.bin","a0ad1d76840d1cef"],["d/c297c599c015.bin","ae0b9667efb2d8b8"],["d/a14f0f63ca13.bin","0c1fb05fad2aa73f"],["d/aceb2e7be4a2.bin","3509a938fc37bfed"],["d/7e6af95d5935.bin","9e3977bf83ed4fd8"],["d/c98f0adb2681.bin","18e7c2d1c0c6a0ce"],["d/bcff6990514f.bin","5d675481be6d3a57"],["d/4ac55439dc49.bin","3de0a1e3b724d62a"],["d/fb9728be7ea4.bin","e14aee2e577f0b1c"],["d/8258edea73c9.bin","a9c1ba0f051af018"],["d/00a1c188f71f.bin","1e60339129bd6784"],["d/55c2b63c6667.bin","2776587bcf0b049b"],["d/dd8b55a3393f.bin","1df8757c0eef952f"],["d/24af27e641e4.bin","0fd46759a138e89c"],["d/3b3fc3a2de12.bin","52d755377ad8b341"],["d/de8ff8fb1576.bin","1b057d1cb93c8bc1"],["d/fd48f6801d60.bin","9aaffed990dd4f4e"],["d/2f344e7e373a.bin","585252bacf0e9290"],["d/6e5ca63f4e59.bin","bdbb353d57ec218d"],["d/6b591a10b897.bin","963b231e00aaa1b5"],["d/91331a08c0a3.bin","9253db21173f0000"],["d/0647aeb41af8.bin","14299a8a23c92bdc"],["d/e9d0a45d6f69.bin","a7e863c9dc94feaf"],["d/db58bb00371a.bin","dbef586747e893c0"],["d/651dae7af741.bin","bd5b4f21ea604644"],["d/029dc855928d.bin","5659c8a9a32f26e2"],["d/9a5c6c73ce29.bin","9bdf886ed211f34f"],["d/fcbfd805a705.bin","e25ac4e37c3f73f4"],["d/5b098877fddd.bin","146dc89beed5e28a"],["d/a62b9af9d94e.bin","fa9fcaba37cd93d7"],["d/605c38435015.bin","30cb1047d9a0bdeb"],["manifest.webmanifest","ef25b3286573dd17"],["pwa/apple-touch-icon.png","75b31e8011a6217b"],["pwa/favicon-32.png","0911aca39fa915e9"],["pwa/icon-192.png","250c177be03eeb8b"],["pwa/icon-512.png","e1ff5baec4fab66b"],["pwa/icon-maskable-512.png","93cbfa1d7bd01eaa"],["pwa/icon.svg","0224ed1d0ee4ab71"]],"onUse":["d/7da0a11ae26d.bin","d/badd369c1bea.bin","d/a5c8b0133ba8.bin","d/9c330b86c299.bin","d/c9c45804101b.bin","d/09b99b3331df.bin","d/7b662dd339c4.bin","d/5e78271d19e6.bin","d/de5293b83d18.bin","d/2f7111a373d1.bin","d/e87b766aa132.bin","d/938262d7b239.bin","d/3cf9a8e53be7.bin","d/24ee5f0a9fb4.bin","d/b3e8573c5078.bin","d/249b9bd124be.bin","d/285e256440e2.bin","d/1a6238111205.bin","d/a5a5481f1fcc.bin","d/fcb5c3e99d9f.bin","d/712ab5d26e13.bin","d/4fbaccbc0a87.bin","d/d08528d63369.bin","d/e5a42af693c0.bin","d/04e4feb0c2e4.bin","d/8ee86ce73f96.bin","d/3b508d50cecd.bin","d/f3c9dc762db1.bin","d/ef2860ec592a.bin","d/3ebed4dfeaed.bin","d/3ed0d5083162.bin","d/e6d30223e7af.bin","d/d3c579891877.bin","d/44a59f4ed5a6.bin","d/41264df6fff4.bin","d/040de07f2357.bin","d/14b2c68a533b.bin","d/599e42665119.bin","d/1cb24524ed71.bin","d/e84adff32203.bin","d/1fd4c30b3974.bin","d/d75aed886226.bin","d/6717e18b5abf.bin","d/fe3929782411.bin","d/ad533deb3c7e.bin","d/359f3226258c.bin","d/f9ccba99024d.bin","d/a56a5c0a4e22.bin","d/0fc1ef6d7d70.bin","d/90686e9c2a46.bin","d/92162c46d2fb.bin","d/b156ca77183c.bin","d/62fe9444dbbc.bin","d/bde043db5f79.bin","d/fada3d4d5446.bin","d/90255b4d3181.bin","d/32aee033926b.bin","d/b05af441bb2e.bin","d/48b0a8424d2b.bin","d/50979d4a0061.bin","d/38686f647de0.bin","d/a4658d6dd8f3.bin","d/8ff2ea3f248a.bin","d/1d3351d7575c.bin","d/b244e47ba230.bin","d/b403a7faaf36.bin","d/a40556c96dfc.bin","d/4094ab182532.bin","d/cab3e08b939d.bin","d/5574b2626e07.bin","d/46eb3ba481e2.bin","d/7d33637333de.bin","d/1bb86cbc4b45.bin","d/d59e98866db4.bin","d/03b900e2d63a.bin","d/4973ff58c341.bin","d/d8658b08e00f.bin","d/adda40e52f35.bin","d/b0b15f2f664a.bin","d/055d5d881207.bin","d/80043a8d7b90.bin","d/160c2515959c.bin","d/821f01664958.bin","d/edb2be6e44ee.bin","d/cde8322f12ca.bin","d/c650f127dd43.bin","d/0a05d26062a6.bin","d/682452e1c21c.bin","d/39c8f0ab6b78.bin","d/80e66d22487c.bin","d/0080959c7246.bin","d/5b90452b804a.bin","d/31d0c0f2cedb.bin","d/5ae0bf47563f.bin","d/60a27e94e4bf.bin","d/3f0cbecb69d1.bin","d/50ee0d1684b9.bin","d/cd026610f63c.bin","d/5c27a20799a9.bin","d/b8e4c98616e1.bin","d/a0e28053e2c7.bin","d/0e4f241c916b.bin","d/5f10c3384d38.bin","d/4be87ebf5581.bin","d/455698a9b52b.bin","d/b84987c1bc36.bin","d/c48b0c8c291f.bin","d/0a8909518ad3.bin","d/0a1cdfb6f445.bin","d/d9c2b4f8acbe.bin","d/1f12b621cbdd.bin","d/485e6a08de4f.bin","d/2a3880ade22a.bin","d/16ad1f656922.bin","d/8b94d8f85834.bin","d/609ecddeb9e4.bin","d/fb151b2a1f5c.bin","d/73d5d68f2fd2.bin","d/4201151dbd93.bin","d/05eb3a0cdd5a.bin","d/8ce7e67ebe3b.bin","d/3d5f61dfaef9.bin","d/082baeaf2be4.bin","d/bec81c2df723.bin","d/a208efd6ff94.bin","d/ca85fe475a06.bin","d/0de02b482605.bin","d/377e1e58ec03.bin","d/62bbafc204f6.bin","d/b7c86a73fce1.bin","d/8fa55cbfd8c5.bin","d/6887e9df2f08.bin","d/29d366f0ebf8.bin","d/3963841fd869.bin","d/fde96506bdd0.bin","d/0bc45d60f24d.bin","d/2356587eb015.bin","d/7274911dcd06.bin","d/f22ae97f955b.bin","d/abf5e7d86ed4.bin","d/1bb52b0eb457.bin","d/ccdaf717bc18.bin","d/6bfcea350468.bin","d/fa309513e5f5.bin","d/6be1444fcee7.bin","d/4998fec0b9db.bin","d/0fea75e45b0b.bin","d/b2065a2bb711.bin","d/32d053505798.bin","d/8f4a7051477c.bin","d/40d7ec5b52b4.bin","d/8971ed5c3ebf.bin","d/03cec65211f5.bin","d/e6482fbb3d9f.bin","d/dae0fd8d2dc7.bin","d/434cb9997811.bin","d/fab60c956409.bin","d/89ff2c17f4e4.bin","d/83163186e10e.bin","d/32c4fec4a4b0.bin","d/57ef0b222edf.bin","d/b40d6a37116e.bin","d/e66d906ca95c.bin","d/9883bc134e59.bin","d/852aa48c8f5e.bin","d/16e60b79b4f6.bin","d/8043d7e9d4be.bin","d/55ff97c18dea.bin","d/15c8b300c0c0.bin","d/85bfa280409f.bin","d/d6ee57e6d7fc.bin","d/3961ae0c7874.bin","d/f8034fcc9d23.bin","d/b4af556f9d72.bin","d/5f11bbf37d83.bin","d/8b968bb84f89.bin","d/e17fa3756b4a.bin","d/c0af9cd25214.bin","d/cc1a85e036a0.bin","d/ecf42f2ac4ac.bin","d/672db1361966.bin","d/f54d8940d4ae.bin","d/66e2bea2f2f2.bin","d/9bade6111749.bin","d/eae71c4484a9.bin","d/b592d789b2ea.bin","d/2d1ed4b74de6.bin","d/5a0efd2e68d2.bin","d/1ffa0d7ff19f.bin","d/59c5b450db50.bin","d/8dad2b995bd2.bin","d/bb3254325a0a.bin","d/93b0b4732f3c.bin","d/4b66b6e87098.bin","d/f2600f226fca.bin","d/0f5d6b9d36c5.bin","d/de6f8e60899b.bin","d/4031cafde625.bin","d/dfc41cf0ed6a.bin","d/9cd512147afe.bin","d/901b6bd4e390.bin","d/1c09f48ab2c4.bin","d/19f80b65613e.bin","d/961f73cf021d.bin","d/6fc4943b7d1d.bin","d/27f8f5f73b2c.bin","d/f9823d1f0812.bin","d/f3fa392a9e7a.bin","d/1270e1603907.bin","d/caf65699d00c.bin","d/fa331ba3a4a9.bin","d/cbdcadef4bd4.bin","d/17c3188b42d3.bin","d/20ba6be84a1c.bin","d/56bbbaa77dbe.bin","d/5fa9d19cf5aa.bin","d/5aa5be88453e.bin","d/45f466c2378f.bin","d/0382edf44bc5.bin","d/4de6f445c7dd.bin","d/e4fefd677eda.bin","d/675d99e6e2fc.bin","d/c987caddc1e9.bin","d/8d5045f09551.bin","d/1d09de33916d.bin","d/fa7a46b0bd01.bin","d/ffcf2c4693d9.bin","d/76d8131b076f.bin","d/84d47510015e.bin","d/2614b3a6bb2d.bin","d/09dd6f22f36e.bin","d/e1cf7ef06086.bin","d/83782a6fc74c.bin","d/8bd4605a57f6.bin","d/2acd28e12deb.bin","d/b5c56eacf80b.bin","d/6194c3e72ded.bin","d/6faaf2f1921b.bin","d/cee406d5ac50.bin","d/8ec3e10de374.bin","d/023356b49a83.bin","d/a62398bc877a.bin","d/a80f69f987a2.bin","d/dbbf35b0f37d.bin","d/483d046ecdfd.bin","d/51abd4e31a9f.bin","d/819463eb3223.bin","d/8ce26ae4f500.bin","d/d743d70281d7.bin","d/7b94f5ded74d.bin","d/c59aeb722dad.bin","d/c720521007f7.bin","d/6f516ebdaafd.bin","d/8277ce75266c.bin","d/7bdb3990f740.bin","d/8cfefd5fb960.bin","d/b802055b2065.bin","d/70d3f7f142dd.bin","d/2771e0412d68.bin","d/7ee06576e9eb.bin","d/e3000f6e6430.bin","d/f6b527108be8.bin","d/524e616e94f9.bin","d/0e66031f0609.bin","d/63b4ee120bf6.bin","d/b6f47d02c6b4.bin","d/895adf9d4a1e.bin","d/cae574ae298d.bin","d/b30daeaab32c.bin","d/b5378110c8c4.bin","d/a2854657ac6c.bin","d/8acb2f545e0b.bin","d/9be9dbaa13ec.bin","d/41161ca391d1.bin","d/f8680e7fb934.bin","d/b91f243876c0.bin","d/6bb7eeb65286.bin","d/2c86bda4903a.bin","d/ae4e4355ba80.bin","d/6c915d60f461.bin","d/e9cd048e1c75.bin","d/9d18df2d5380.bin","d/2ccd0357a15f.bin","d/155f4c1f92bc.bin","d/2810f796f615.bin","d/2a70f094a2c8.bin","d/cfa5397179c6.bin","d/cfb365984ee9.bin","d/fb88602b0d45.bin","d/6cffe0c374c4.bin","d/dc13669f7b62.bin","d/6a6430e3d936.bin","d/ca4bbcc9c0ef.bin","d/bac1d432ebf8.bin","d/7f7e93f0e8e3.bin","d/362787a8b65c.bin","d/4ec569acceb8.bin","d/d6598675a4b4.bin","d/cf353c51ba33.bin","d/460ba1301911.bin","d/30f5ab970a09.bin","d/1fd9ccb2b219.bin","d/46ae4287b031.bin","d/de3fbffe1abc.bin","d/387275da4536.bin","d/9f55426c2c56.bin","d/27e6fa0ae23d.bin","d/9432ce3b8661.bin","d/3da4138283c0.bin","d/de90be2cccf1.bin","d/ef950771a316.bin","d/60e400058976.bin","d/9ae537d0126f.bin","d/1d2ac7d5b871.bin","d/726a85d58420.bin","d/7a3dcf00ce76.bin","d/6d72c78d6e55.bin","d/e4cc1b9680ef.bin","d/a265ec964135.bin","d/2557034d3607.bin","d/cf74ae4d8fc0.bin","d/511028a27fc9.bin","d/b874640f3570.bin","d/12dde22ff415.bin","d/6aa7d9639be6.bin","d/3ff85ba697d1.bin","d/cb54b07d41a9.bin","d/a1b76c9114dc.bin","d/8109ae1f781e.bin","d/bd986d5392ad.bin","d/e7dac8f34a7f.bin","d/22c602bc282f.bin","d/018006868e03.bin","d/56d49f773cfb.bin","d/9a576e7db7c2.bin","d/729ece4dc380.bin","d/38eae3cd69aa.bin","d/ddcbbd26a04f.bin","d/1f720b95cc70.bin","d/49a335b45b45.bin","d/1ae23374cbf3.bin","d/91bb73e4277f.bin","d/d5dc06edfadb.bin","d/755526b842cb.bin","d/93b7aa0b112c.bin","d/699cb9bf3525.bin","d/67bb1aea73c6.bin","d/330c8e4215a9.bin","d/fd42c389b19b.bin","d/966c0a3f891f.bin","d/054e14c1355a.bin","d/48b8e14f4ebc.bin","d/66bd773f9f45.bin","d/b5f36ddee418.bin","d/b457c5177290.bin","d/222cf96da7f3.bin","d/b948c23c9cec.bin","d/a8d0aedfd9a2.bin","d/6fa47bdfddb4.bin","d/d87ebe45326d.bin","d/fa67a84c07fb.bin","d/cb4120baa194.bin","d/8687fddcaf94.bin","d/9f5610f22062.bin","d/62b0be3e25d5.bin","d/5295a825bb40.bin","d/9f1102454e4f.bin","d/1267c778d7aa.bin","d/5149336fa064.bin","d/67bfda65baa9.bin","d/387690d97172.bin","d/05e2738ab786.bin","d/42f5a6dff9f1.bin","d/2864daf9f829.bin","d/e373312078de.bin","d/6cc72c193894.bin","d/1366add2596c.bin","d/ed408c0cf6c6.bin","d/7e45fcc49b9a.bin","d/e06d0d8e9963.bin","d/94a939ab5cf9.bin","d/73a7892f93e6.bin","d/cf92b9ba6a3d.bin","d/157fa138345d.bin","d/4634b4e48a73.bin","d/8c9551a70e6c.bin","d/02f6ba60ec3f.bin","d/2a845a700fa0.bin","d/646637a29f7e.bin","d/792d5192574d.bin","d/b4959de01b4f.bin","d/877984784426.bin","d/94968ad79b97.bin","d/393227bc2e7a.bin","d/70d23c1a1b2c.bin","d/bc0a5ef6290c.bin","d/0ab2613c7fd8.bin","d/b7fa46dab89d.bin","d/4b17d8c9fbaf.bin","d/8085926c2bba.bin","d/a431ced8bfa5.bin","d/c3ec16f5091c.bin","d/413be024a8ee.bin","d/52d18efd33c4.bin","d/b328c691ab7d.bin","d/a0003f9c0e19.bin","d/ca5d08d3d1ca.bin","d/3d79a97f8d1a.bin","d/a382e0b3ab7e.bin","d/07877fc08b83.bin","d/eef8189a06d6.bin","d/bbf25acf4b5c.bin","d/ba710ba1482d.bin","d/ad6990a10e8c.bin","d/8d5cd1cd3175.bin","d/dc54f95f9c66.bin","d/ec8676212c2f.bin","d/8d4c17d69188.bin","d/fcedee56f739.bin","d/cffcbfe0ad1e.bin","d/25ff1c696d4a.bin","d/2d3dac696ac3.bin","d/ba9173028fc3.bin","d/4fe223f76cab.bin","d/f3bec8aa47d8.bin","d/2796d8155190.bin","d/dbcd4150f42e.bin","d/fa4e22989e69.bin","d/fabf200acb9b.bin","d/d7335797a462.bin","d/60a45540e275.bin","d/7ebe96a13721.bin","d/af2cf857e80c.bin","d/d7e8e775aa62.bin","d/bfdb7435c5d3.bin","d/5c288855f936.bin","d/9775e1b7b5a8.bin","d/7ebf295ce424.bin","d/d491ba69a075.bin","d/097745a8005d.bin","d/e1e46c8c3bf1.bin","d/a7d6697a5b1e.bin","d/a8fb3d520c34.bin","d/eaa07e00ef9c.bin","d/00ea8524df1d.bin","d/765c37998976.bin","d/b28eea09ce5b.bin","d/d6cb05b2ff2a.bin","d/945da4f31b35.bin","d/4a0b275a6e48.bin","d/3a6617aaa350.bin","d/6fd497d5d6c9.bin","d/8616a8beaf2d.bin","d/548bba38fbf1.bin","d/cfd548ead473.bin","d/156b567ae575.bin","d/29203e74297f.bin","d/be4e529b8362.bin","d/bc957f1834d8.bin","d/5bf0ca4d3ce1.bin","d/1715650f8f90.bin","d/4f6da89ca938.bin","d/ae2aba747a99.bin","d/2c8680eb8e59.bin","d/e3e79f28c509.bin","d/f08f979fb497.bin","d/af840cd4c9aa.bin","d/1a7d6314b397.bin","d/f6ee161de0a8.bin","d/142f654c483f.bin","d/a0b9f130d3b4.bin","d/37b0de329163.bin","d/aad085b41412.bin","d/b80eef1bd971.bin","d/02adaaaaf66b.bin","d/c5c042599cbc.bin","d/85626fa3a7af.bin","d/d1848cb3eb05.bin","d/9e236a808ae1.bin","d/09d3ecf27f1f.bin","d/b3e039e98b4d.bin","d/27323789d405.bin","d/62926e50cbd2.bin","d/2e7d6cb00024.bin","d/ab715ea8a91f.bin","d/e1a805f76253.bin","d/b03b10e1016b.bin","d/dd6c5c742832.bin","d/5f5dfaf6177b.bin","d/fd38130c5d5b.bin","d/cf897be4bfa1.bin","d/d6f77413c9de.bin","d/c31566eed5d4.bin","d/1f0bffadd374.bin","d/a77c97f370ab.bin","d/3e6b788a0568.bin","d/df729d6dbc45.bin","d/491e1c168553.bin","d/b3e8ee0ffd59.bin","d/e5337cfaee87.bin","d/dc16c583fd29.bin","d/7c69f5c55fa8.bin","d/421ba38226b3.bin","d/4105c12f856a.bin","d/f8055936454b.bin","d/62a86545fcab.bin","d/3b48669c89f0.bin","d/77b28c75ff68.bin","d/7e519c49629f.bin","d/f389814a5c79.bin","d/c8eef7ae892d.bin","d/988c881ffe9c.bin","d/92bfa4029660.bin","d/c88673d7ccf6.bin"],"groups":[[376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429],[430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457],[],[180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235],[264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319],[68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123],[320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375],[124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179],[236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263],[458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513]],"packs":[[0,"e273775af887"],[1,"f6c671ef5b83"],[2,"5d766ef87f06"],[3,"c826495b5e7b"],[4,"5ea8ba3dfc1e"],[5,"d07afbc6145a"],[6,"7c5c3f13057d"],[7,"325ec3e81643"],[8,"adcfb1d0f8ae"],[9,"47c612023680"],[10,"58ef7ef6d031"],[11,"30a572ec0552"],[12,"9cbccfe41cba"],[13,"66417da39c00"],[14,"74fe5fe34b2e"],[15,"14e3223e60bc"],[16,"fef0a335e046"],[17,"4f68e24f3771"],[18,"abb88393d461"],[19,"635a3e3994a9"],[20,"83e221c6e705"],[21,"f78803898d97"],[22,"a1de557b3e3b"],[23,"e3d2cc2621b7"],[24,"6e81f8c5ac7b"],[25,"916d9c871ca1"],[26,"3e55bd0f95ea"],[27,"a3b8bc444653"],[28,"a6e097626b9d"],[29,"0d606395ee16"],[30,"a46a3d62eb8d"],[31,"287f2df1534f"],[32,"2e279499e0bf"],[33,"177e677be994"],[34,"b0baff2fafa2"],[35,"b738dd5836d8"],[36,"00fb39d79467"],[37,"451b2e21800e"],[38,"94fe184a160d"],[39,"1b786027e821"],[40,"6aedd1656885"],[41,"29105cce12aa"],[42,"cf3229452db8"],[43,"3e29cff4d1b8"],[44,"4a47561b5f4c"],[45,"e6b311381157"],[46,"ba2b61e9b2ee"],[47,"6c241a2927d3"],[48,"c9f62f3edb0c"],[49,"b7eded6833fa"],[50,"59b694cf0c90"],[51,"b67a4c1a85a0"],[52,"2a930c6df820"],[53,"cb3248ec8dda"],[54,"282ec0801f67"],[55,"4634a12c9ad1"],[56,"5d2b5628acd6"],[57,"b2e31e63b4ac"],[58,"cad07d27f7f8"],[59,"4fab04131fb3"],[60,"0de203ebc3c9"],[61,"cff2d7f3d115"],[62,"7644192d747a"],[63,"cc1c3a519f71"],[64,"cefce06db97e"],[65,"88205c5deed4"],[66,"ef19083b295b"],[67,"542d2ca9f6ef"]]};

var PREFIX = 'gl1-app-';
var CACHE = PREFIX + BUILD.version;
var BASE = new URL('./', self.location.href).href;
var START = BASE + 'index.html';
var CORE = {}, ON_USE = {};
BUILD.core.forEach(function (e) { CORE[BASE + e[0]] = e[1]; });
BUILD.onUse.forEach(function (f) { ON_USE[BASE + f] = 1; });
var nudged = false;
// Merkzettel im Zwischenspeicher: Nummer des zuletzt benutzten Themes (nur die Zahl, kein Inhalt)
var GROUP_NOTE = BASE + 'bildgruppe';
// Kurspakete heißen in jeder verschlüsselten Version anders. BUILD.packs nennt je Paket seine Nummer in onUse und eine gleichbleibende Kennung.
// PACK_MAP: Adresse -> Kennung dieser Version, liest die nächste Version. PACK_WISH: Kennungen der benutzten Pakete, auch solcher, deren Laden noch aussteht.
var PACK_MAP = BASE + 'kurskarte', PACK_WISH = BASE + 'kurswunsch';
var PACK_ID = {};
(BUILD.packs || []).forEach(function (p) { PACK_ID[BASE + BUILD.onUse[p[0]]] = p[1]; });

function plainUrl(u) { return String(u).split('#')[0].split('?')[0]; }
function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }

/** Holt eine Grunddatei frisch und prüft den Fingerabdruck, damit nie Dateien zweier Versionen gemischt werden. */
function fetchCore(cache, url) {
  return fetch(url, { cache: 'no-cache' }).then(function (r) {
    if (!r.ok) throw new Error('Laden fehlgeschlagen: ' + url);
    return r.arrayBuffer().then(function (buf) {
      return crypto.subtle.digest('SHA-256', buf).then(function (h) {
        if (hex(h).slice(0, 16) !== CORE[url]) throw new Error('Andere Version: ' + url);
        return cache.put(url, new Response(buf, { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream' } }));
      });
    });
  });
}

/** Lädt höchstens sechs Dateien gleichzeitig. */
function fetchAllCore(cache) {
  var urls = Object.keys(CORE), i = 0;
  function next() { return i < urls.length ? fetchCore(cache, urls[i++]).then(next) : Promise.resolve(); }
  return Promise.all([0, 1, 2, 3, 4, 5].map(next));
}

/** Holt eine Datei bei Gebrauch, falls sie noch fehlt. Ein Fehlschlag stört nichts, der nächste Anlass versucht es wieder. */
function keep(cache, url) {
  return cache.match(url).then(function (hit) {
    return hit ? null : fetch(url, { cache: 'no-cache' }).then(function (r) { return r.status === 200 ? cache.put(url, r) : null; });
  }).catch(function () { /* offline oder Speicher voll */ });
}

/** Bilder des zuletzt benutzten Themes vollständig bereithalten, höchstens vier gleichzeitig. */
function keepGroup(cache, nr) {
  var list = (BUILD.groups || [])[nr], i = 0;
  if (!list || !list.length) return Promise.resolve();
  function next() { return i < list.length ? keep(cache, BASE + BUILD.onUse[list[i++]]).then(next) : Promise.resolve(); }
  return cache.put(GROUP_NOTE, new Response(String(nr))).catch(function () { /* Speicher voll */ }).then(function () { return Promise.all([0, 1, 2, 3].map(next)); });
}

/** Neue Version: Theme aus dem Zwischenspeicher der bisherigen Version übernehmen, damit es auch nach dem Wechsel offline da ist. */
function adoptGroup(cache) {
  return caches.keys().then(function (names) {
    return Promise.all(names.filter(function (n) { return n.indexOf(PREFIX) === 0 && n !== CACHE; }).map(function (n) {
      return caches.open(n).then(function (c) { return c.match(GROUP_NOTE); }).then(function (r) { return r ? r.text() : null; });
    }));
  }).then(function (nrs) {
    var nr = nrs.filter(function (x) { return x !== null; }).pop();
    return nr === undefined ? null : keepGroup(cache, Number(nr));
  }).catch(function () { /* Bilder kommen dann bei Gebrauch */ });
}

function readNote(cache, note, empty) {
  return cache.match(note).then(function (r) { return r ? r.json() : empty; }).catch(function () { return empty; });
}

/** Gemerkte Kurspakete holen, soweit sie fehlen, höchstens drei gleichzeitig. */
function keepWish(cache) {
  return readNote(cache, PACK_WISH, []).then(function (ids) {
    var urls = Object.keys(PACK_ID).filter(function (u) { return ids.indexOf(PACK_ID[u]) >= 0; }), i = 0;
    function next() { return i < urls.length ? keep(cache, urls[i++]).then(next) : Promise.resolve(); }
    return Promise.all([0, 1, 2].map(next));
  });
}

/** Neue Version: benutzte Kurspakete der bisherigen Versionen übernehmen. Was nicht gleich lädt, bleibt gemerkt und kommt beim nächsten Start mit Internet. */
function adoptPacks(cache) {
  if (!Object.keys(PACK_ID).length) return Promise.resolve();
  return caches.keys().then(function (names) {
    return Promise.all(names.filter(function (n) { return n.indexOf(PREFIX) === 0; }).map(function (n) {
      return caches.open(n).then(function (c) {
        return Promise.all([readNote(c, PACK_WISH, []), n === CACHE ? {} : readNote(c, PACK_MAP, {})]).then(function (r) {
          return Promise.all(Object.keys(r[1]).map(function (u) { return c.match(u).then(function (hit) { return hit ? r[1][u] : null; }); })).then(function (used) { return r[0].concat(used); });
        });
      });
    }));
  }).then(function (lists) {
    var ids = [].concat.apply([], lists).filter(function (x, i, all) { return x && all.indexOf(x) === i; });
    if (!ids.length) return null;
    return cache.put(PACK_WISH, new Response(JSON.stringify(ids))).then(function () { return keepWish(cache); });
  }).catch(function () { /* Kurspakete kommen dann bei Gebrauch */ });
}

/** Einer schon bereitliegenden neuen Version sagen, dass gerade ein weiteres Kurspaket benutzt wurde. */
function tellNext() {
  var r = self.registration;
  [r.installing, r.waiting].forEach(function (w) { if (w) w.postMessage({ type: 'kurse' }); });
}

function store(url, response) {
  return caches.open(CACHE).then(function (c) { return c.put(url, response); }).then(function () { if (PACK_ID[url]) tellNext(); }).catch(function () { /* Speicher voll: ohne Zwischenspeicher weiter */ });
}

self.addEventListener('install', function (e) {
  // Kein skipWaiting: die neue Version wartet, bis jemand auf den Hinweis tippt oder die App neu startet.
  e.waitUntil(caches.open(CACHE).then(function (c) { return fetchAllCore(c).then(function () {
    return Object.keys(PACK_ID).length ? c.put(PACK_MAP, new Response(JSON.stringify(PACK_ID))) : null;
  }).then(function () { return adoptPacks(c); }).then(function () { return adoptGroup(c); }); }).catch(function (err) {
    return caches.delete(CACHE).then(function () { throw err; });
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (names) {
    return Promise.all(names.filter(function (n) { return n.indexOf(PREFIX) === 0 && n !== CACHE; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

/** Kurze Zwischenseite: wartet, bis die neue Version wirklich aktiv ist (höchstens fünf Sekunden), und lädt dann die App. */
var SWITCH_PAGE = '<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Englisch-Vokabel-App</title>' +
  '<style>body{margin:0;background:#f4f6fb;color:#1c2330;font:600 17px/1.4 system-ui,sans-serif;text-align:center}main{padding:24vh 20px 0}' +
  'button{font:inherit;min-height:48px;margin-top:16px;padding:10px 24px;border:0;border-radius:12px;background:#17375e;color:#fff}' +
  '@media(prefers-color-scheme:dark){body{background:#13161a;color:#e9edf2}button{background:#ffd95a;color:#1b2747}}</style>' +
  '<main><div role="status">Neue Version wird geladen …</div><button id="b" type="button" hidden onclick="location.reload()">Neu laden</button></main>' +
  '<script>(function(){var n=0,d=false;setTimeout(function(){document.getElementById("b").hidden=false},8000);' +
  'function go(){if(!d){d=true;location.reload()}}' +
  'function look(){navigator.serviceWorker.getRegistration().then(function(r){var a=r&&r.active;if(++n>50||!r||(!r.waiting&&a&&a.state==="activated"))go();else setTimeout(look,100)},go)}' +
  'setTimeout(look,50)})()<\/script>';

function startPage() {
  return caches.open(CACHE).then(function (c) { return c.match(START); }).then(function (r) { return r || fetch(START); });
}

/** Seitenaufruf. Liegt eine neue Version bereit und ist sonst kein Fenster offen, wird sie bei diesem Start übernommen. */
function navigate() {
  var waiting = self.registration.waiting;
  if (!waiting || nudged) return startPage();
  return self.clients.matchAll({ type: 'window' }).then(function (list) {
    if (list.length > 1) return startPage();
    nudged = true;
    waiting.postMessage({ type: 'uebernehmen' });
    return new Response(SWITCH_PAGE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request, url = plainUrl(req.url);
  if (req.method !== 'GET' || url.indexOf(BASE) !== 0 || !BUILD.core.length) return;
  if (req.mode === 'navigate') {
    if (url === BASE || url === START) e.respondWith(navigate());
    else e.respondWith(fetch(req).catch(startPage));
    return;
  }
  if (!CORE[url] && !ON_USE[url]) return;
  e.respondWith(caches.open(CACHE).then(function (c) { return c.match(url); }).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (r) {
      if (r.status === 200 && ON_USE[url]) e.waitUntil(store(url, r.clone()));
      return r;
    });
  }));
});

self.addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type === 'uebernehmen') { self.skipWaiting(); return; }
  if (d.type === 'kurse') { e.waitUntil(caches.open(CACHE).then(adoptPacks)); return; }
  // Die Seite zeigt ein Bild dieses Themes
  if (d.type === 'bildgruppe' && typeof d.nr === 'number') { e.waitUntil(caches.open(CACHE).then(function (c) { return keepGroup(c, d.nr); })); return; }
  // Dateien, die die Seite beim allerersten Besuch schon vor dem Worker geladen hat
  if (d.type === 'merken' && Array.isArray(d.urls)) {
    e.waitUntil(caches.open(CACHE).then(function (c) {
      return Promise.all(d.urls.map(plainUrl).filter(function (u) { return ON_USE[u]; }).map(function (u) { return keep(c, u); })).then(function () { tellNext(); return keepWish(c); });
    }));
  }
});

import secrets, hashlib
p='/home/claude/kiszolgalo/virtualis-seta/api/data/titkos.php'
open(p,'w').write("<?php return array('initial_hash' => '%s', 'admin_email' => 'teszt@example.com', 'link_seed' => '%s');\n" % (hashlib.sha256(secrets.token_bytes(16)).hexdigest(), secrets.token_hex(16)))

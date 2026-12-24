import hashlib
import hmac
import os
def _derive(password:str,salt:bytes)->bytes:
    return hashlib.scrypt(password.encode(),salt=salt,n=2**14,r=8,p=1,dklen=64)
def hash_password(password:str)->str:
    salt=os.urandom(18)
    return f"{salt.hex()}${_derive(password,salt).hex()}"
def verify_password(password:str,hashed:str)->bool:
    salt,digest=hashed.split(":")
    return hmac.compare_digest(_derive(password,bytes.fromhex(salt)).hex(),bytes.fromhex(digest))
    
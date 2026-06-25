import os
import urllib.request

urls = {
    'out.jpg': 'https://www.kingsukhguesthouse.com/assets/out.jpg',
    'small.jpg': 'https://www.kingsukhguesthouse.com/assets/small.jpg',
    'large.jpg': 'https://www.kingsukhguesthouse.com/assets/large.jpg',
    'location.png': 'https://www.kingsukhguesthouse.com/images/location.png',
    'call.png': 'https://www.kingsukhguesthouse.com/images/call.png'
}

os.makedirs('images', exist_ok=True)
for name, url in urls.items():
    print(f'Downloading {name} from {url}')
    urllib.request.urlretrieve(url, os.path.join('images', name))
print('Download complete.')

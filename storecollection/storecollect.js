var template = 'page.collection-all';
            var formatMoney = '{{amount}}₫';
            jQuery.themeAssets = {
                arrowDown: '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 12 8" style="enable-background:new 0 0 12 8; width: 12px; height: 8px;" xml:space="preserve"><polyline points="0,2 2,0 6,4 10,0 12,2 6,8 0,2 "/></svg>',
                arrowRight: '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 31 10" style="enable-background:new 0 0 31 10; width: 31px; height: 10px;" xml:space="preserve"><polygon points="31,5 25,0 25,4 0,4 0,6 25,6 25,10 "/></svg>',
            };
            jQuery.themeCartSettings = 'overlay';

            //<![CDATA[
                if ((typeof Haravan) === 'undefined') {
                    Haravan = {};
                }
                Haravan.culture = 'vi-VN';
                Haravan.shop = 'urbanmonkey.myharavan.com';
                Haravan.theme = {
                    "name": "um-15122023",
                    "id": 1001181365,
                    "role": "main"
                };
                Haravan.domain = 'urbanmonkey.vn';
                //]]>

                window.dataLayer = window.dataLayer || [];
                function gtag() {
                    dataLayer.push(arguments);
                }
                gtag('js', new Date());
    
                gtag('config', 'AW-11334244433');

                 //<![CDATA[
            (function() {
                function asyncLoad() {
                    var urls = ["https://onapp.haravan.com/promotionbar/embed/asset/frontend/promotionbar.js?shop=urbanmonkey.myharavan.com&ver=1700298980105", "https://google-shopping.haravan.com/conversions/add_to_cart.js?id=AW-11334244433&label=hfyHCOHc7OAYENGwy5wq", "https://app.hstatic.net/socialloginplus/200000219127/script-tag.js?v=1703502983082", "https://hstatic.net/127/200000219127/20/2024/10-8/noname_5d249543b8724e03b4a54940f554b9f1.js"];
                    for (var i = 0; i < urls.length; i++) {
                        var s = document.createElement('script');
                        s.type = 'text/javascript';
                        s.async = true;
                        s.src = urls[i];
                        var x = document.getElementsByTagName('script')[0];
                        x.parentNode.insertBefore(s, x);
                    }
                }
                window.attachEvent ? window.attachEvent('onload', asyncLoad) : window.addEventListener('load', asyncLoad, false);
            }
            )();
            //]]>

            window.HaravanAnalytics = window.HaravanAnalytics || {};
            window.HaravanAnalytics.meta = window.HaravanAnalytics.meta || {};
            window.HaravanAnalytics.meta.currency = 'VND';
            var meta = {
                "page": {
                    "pageType": "page",
                    "resourceType": "page",
                    "resourceId": 1003493649
                }
            };
            for (var attr in meta) {
                window.HaravanAnalytics.meta[attr] = meta[attr];
            }
            window.HaravanAnalytics.AutoTrack = true;

            gtag('event', 'conversion', {
                'send_to': 'AW-11334244433/fKQyCN7c7OAYENGwy5wq'
            });

            window.fbAsyncInit = function() {
                FB.init({
                    xfbml: true,
                    version: 'v9.0'
                });
            }
            ;

            (function(d, s, id) {
                var js, fjs = d.getElementsByTagName(s)[0];
                if (d.getElementById(id))
                    return;
                js = d.createElement(s);
                js.id = id;
                js.src = 'https://connect.facebook.net/vi_VN/sdk/xfbml.customerchat.js';
                fjs.parentNode.insertBefore(js, fjs);
            }(document, 'script', 'facebook-jssdk'));

            window.dataLayer = window.dataLayer || [];
            function gtag() {
                dataLayer.push(arguments);
            }
            gtag('js', new Date());
            gtag('config', 'G-3NMDT6RWGR');

            $(document).ready(function(){
                var slider = $('.slider-collection');
                var duration = 500;	
                slider.owlCarousel({
                    items:1,
                    nav: true,
                    dots: true,
                    loop: true,	
                    smartSpeed: 1000
                })
            })
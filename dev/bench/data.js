window.BENCHMARK_DATA = {
  "lastUpdate": 1796170173470,
  "repoUrl": "https://github.com/matyushkin/djvu-rs",
  "entries": {
    "djvu-rs benchmarks": [
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a5c2dd11e74e0323778e3400abb1b58eab504b80",
          "message": "Merge pull request #704 from matyushkin/issue-687-resolver\n\nfeat(document): add typed indirect component resolver",
          "timestamp": "2026-07-13T22:45:57+08:00",
          "tree_id": "9bcba3aa01620b4c9ba0f744dabf0b028fc6eee0",
          "url": "https://github.com/matyushkin/djvu-rs/commit/a5c2dd11e74e0323778e3400abb1b58eab504b80"
        },
        "date": 1783955493297,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 167738,
            "range": "± 1449",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 162673,
            "range": "± 2437",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 776538,
            "range": "± 3426",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 592489,
            "range": "± 2497",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1310597,
            "range": "± 18839",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2446,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10794139,
            "range": "± 135675",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3858483,
            "range": "± 23292",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2583651,
            "range": "± 57973",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 950805,
            "range": "± 4511",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 666933,
            "range": "± 1770",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 263250,
            "range": "± 954",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 8951852,
            "range": "± 149044",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 577432,
            "range": "± 1768",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2180143,
            "range": "± 3964",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3382356,
            "range": "± 10610",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 47165263,
            "range": "± 761075",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160489,
            "range": "± 2095",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24181107,
            "range": "± 56186",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 8568684,
            "range": "± 33253",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3001218,
            "range": "± 5287",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13357055,
            "range": "± 101785",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6490306,
            "range": "± 16200",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 52403039,
            "range": "± 273803",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 936905498,
            "range": "± 2409771",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 18320492,
            "range": "± 15772",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 384427194,
            "range": "± 2879173",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 17695137439,
            "range": "± 431600810",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16636880,
            "range": "± 184182",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 17347085,
            "range": "± 83087",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 172242,
            "range": "± 346",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 976063,
            "range": "± 3140",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4215722,
            "range": "± 30616",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16901384,
            "range": "± 65441",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1010425,
            "range": "± 8326",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10226193,
            "range": "± 25384",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10197587,
            "range": "± 46971",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5487236,
            "range": "± 4053",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 25914158,
            "range": "± 1014820",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 92288064,
            "range": "± 335256",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84805526,
            "range": "± 215614",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4123600,
            "range": "± 21773",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16477894,
            "range": "± 166432",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84833168,
            "range": "± 209885",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 92259995,
            "range": "± 133613",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 88580079,
            "range": "± 104871",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 86554175,
            "range": "± 70728",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3489002,
            "range": "± 4693",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4457128,
            "range": "± 6828",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84911506,
            "range": "± 182118",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80857136,
            "range": "± 48976",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 81942847,
            "range": "± 240204",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 585811,
            "range": "± 1127",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4441063,
            "range": "± 9781",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 88536720,
            "range": "± 121170",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80842755,
            "range": "± 154567",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10052977,
            "range": "± 17889",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 26615108,
            "range": "± 25549",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 83377,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 86231063,
            "range": "± 68968",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 170962,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 172876,
            "range": "± 141",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 83485,
            "range": "± 707",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84498,
            "range": "± 193",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10056701,
            "range": "± 10203",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10391263,
            "range": "± 49849",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 88547452,
            "range": "± 53960",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 88541829,
            "range": "± 51244",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80822051,
            "range": "± 52415",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 83763565,
            "range": "± 85171",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 83994,
            "range": "± 239",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1158328,
            "range": "± 5981",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 21415111,
            "range": "± 55051",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 281665778,
            "range": "± 316805",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1164334531,
            "range": "± 2810567",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1655265949,
            "range": "± 2346549",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2134446,
            "range": "± 56747",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2112,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 21261964,
            "range": "± 302802",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 7377037,
            "range": "± 186319",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 7586501,
            "range": "± 251323",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3282546,
            "range": "± 14429",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 24472758,
            "range": "± 474567",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6549,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 225510,
            "range": "± 8981",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110725945,
            "range": "± 309933",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 13195036,
            "range": "± 89503",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 306243419,
            "range": "± 1498892",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 3014249,
            "range": "± 22730",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 33875271,
            "range": "± 299425",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 5887215,
            "range": "± 38635",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 89379601,
            "range": "± 329987",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 74551030,
            "range": "± 780174",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 77253003,
            "range": "± 234836",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 173877,
            "range": "± 1707",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 26834795,
            "range": "± 76917",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8598000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49997000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 48134000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0666fdea2e6cc9cc99950c12412495996d8d5b2",
          "message": "Merge pull request #706 from matyushkin/codex/682-conformance-dashboard\n\nfeat: publish DjVu conformance dashboard (#682)",
          "timestamp": "2026-07-13T22:58:25+08:00",
          "tree_id": "040a5384a330f8f2cc0d3d4f82ed79c1545900c9",
          "url": "https://github.com/matyushkin/djvu-rs/commit/d0666fdea2e6cc9cc99950c12412495996d8d5b2"
        },
        "date": 1783956900503,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 73,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 103199,
            "range": "± 505",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 131646,
            "range": "± 803",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 643206,
            "range": "± 1885",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 377708,
            "range": "± 7657",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1002698,
            "range": "± 19994",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 1887,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 8271461,
            "range": "± 227752",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3185263,
            "range": "± 15856",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2012772,
            "range": "± 55261",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 780422,
            "range": "± 13050",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 524640,
            "range": "± 3360",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 199109,
            "range": "± 11956",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 7501736,
            "range": "± 18085",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 470584,
            "range": "± 16380",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 1827015,
            "range": "± 42899",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 2688032,
            "range": "± 6879",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 37424426,
            "range": "± 1340100",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 116433,
            "range": "± 3528",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 18752042,
            "range": "± 382369",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 8392884,
            "range": "± 230403",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2478011,
            "range": "± 62727",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 10032153,
            "range": "± 87156",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 5456011,
            "range": "± 94920",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 44631078,
            "range": "± 368095",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 762802306,
            "range": "± 1009317",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 15897722,
            "range": "± 203266",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 370020282,
            "range": "± 4879446",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 15082716914,
            "range": "± 131979440",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 13363417,
            "range": "± 316440",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 14410188,
            "range": "± 261383",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 144690,
            "range": "± 2786",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 826807,
            "range": "± 19828",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 3590099,
            "range": "± 10450",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 14377791,
            "range": "± 430917",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 848486,
            "range": "± 19142",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 8433979,
            "range": "± 254799",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 8432515,
            "range": "± 90791",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 4674245,
            "range": "± 7264",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 21700549,
            "range": "± 118736",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 75565739,
            "range": "± 377265",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 71070753,
            "range": "± 1785236",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 3418964,
            "range": "± 67971",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 13782842,
            "range": "± 79232",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 71289693,
            "range": "± 2264799",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 75791492,
            "range": "± 118604",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 73079174,
            "range": "± 1325499",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 71756793,
            "range": "± 226343",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 2927701,
            "range": "± 14233",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 3663434,
            "range": "± 4632",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 71270894,
            "range": "± 165700",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 68471551,
            "range": "± 532957",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 66969717,
            "range": "± 77077",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 302309,
            "range": "± 4067",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 3664966,
            "range": "± 3006",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 72902803,
            "range": "± 55931",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 68302652,
            "range": "± 216387",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 8375820,
            "range": "± 9307",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 22529841,
            "range": "± 16875",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 69870,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 70839085,
            "range": "± 1421479",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 143899,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 146319,
            "range": "± 589",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 69968,
            "range": "± 1164",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 70606,
            "range": "± 1483",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 8380009,
            "range": "± 35335",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 8521796,
            "range": "± 25112",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 72908246,
            "range": "± 38131",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 73506642,
            "range": "± 98168",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 68312056,
            "range": "± 509932",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 68760070,
            "range": "± 490142",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 70455,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1037659,
            "range": "± 8577",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 17900066,
            "range": "± 133209",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 247859633,
            "range": "± 851491",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 970129638,
            "range": "± 5567843",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1348291950,
            "range": "± 5586142",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1849085,
            "range": "± 150827",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 1713,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 14109156,
            "range": "± 176138",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 5270469,
            "range": "± 40002",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 5180862,
            "range": "± 470502",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 2770612,
            "range": "± 89111",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 20348200,
            "range": "± 418192",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 5527,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 120366,
            "range": "± 16044",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 94389671,
            "range": "± 1609364",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 11046523,
            "range": "± 240516",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 257949242,
            "range": "± 4470708",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2496017,
            "range": "± 7830",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 29415763,
            "range": "± 278443",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 4889811,
            "range": "± 8644",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 70789027,
            "range": "± 219964",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 60196907,
            "range": "± 86027",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 61810702,
            "range": "± 187024",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 118102,
            "range": "± 634",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 22237283,
            "range": "± 65781",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 124000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6877000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 42425000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40585000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5104fa35880a73d47a6b479811098695ab4a6f3c",
          "message": "Merge pull request #707 from matyushkin/codex/683-bm44-pm44\n\nfeat(document): decode legacy FORM:BM44 and FORM:PM44 (#683)",
          "timestamp": "2026-07-13T23:12:29+08:00",
          "tree_id": "e723e03bffe0091d020242c92a6e878f6647f50c",
          "url": "https://github.com/matyushkin/djvu-rs/commit/5104fa35880a73d47a6b479811098695ab4a6f3c"
        },
        "date": 1783958410226,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 175305,
            "range": "± 838",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 163345,
            "range": "± 665",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 765630,
            "range": "± 1491",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 595402,
            "range": "± 6556",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1400251,
            "range": "± 43480",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2485,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10741157,
            "range": "± 48094",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3884922,
            "range": "± 22481",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2611078,
            "range": "± 17193",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 952240,
            "range": "± 16909",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 675886,
            "range": "± 37023",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 245234,
            "range": "± 763",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9602638,
            "range": "± 52208",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 645742,
            "range": "± 1495",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2202195,
            "range": "± 14914",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3415813,
            "range": "± 17200",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 48474968,
            "range": "± 1613021",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160564,
            "range": "± 2738",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24141763,
            "range": "± 56957",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 9825081,
            "range": "± 38212",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3003326,
            "range": "± 61758",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13441605,
            "range": "± 97309",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6618034,
            "range": "± 19741",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 53618504,
            "range": "± 339827",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 932323921,
            "range": "± 4817733",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19177871,
            "range": "± 31423",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 434537038,
            "range": "± 2128892",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 17614453506,
            "range": "± 103938421",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16729775,
            "range": "± 181995",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 16956043,
            "range": "± 45592",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 172708,
            "range": "± 1407",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 972739,
            "range": "± 3172",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4209935,
            "range": "± 28589",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16805749,
            "range": "± 42413",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1005865,
            "range": "± 7642",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10215964,
            "range": "± 24990",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10181196,
            "range": "± 11387",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5454247,
            "range": "± 7276",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 25910756,
            "range": "± 675921",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 89766122,
            "range": "± 225526",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84047735,
            "range": "± 235539",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4106566,
            "range": "± 22407",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16139495,
            "range": "± 62678",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84074069,
            "range": "± 269273",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 89919271,
            "range": "± 180964",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 86432688,
            "range": "± 46655",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 86553190,
            "range": "± 319860",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3473690,
            "range": "± 4681",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4372293,
            "range": "± 36173",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84186693,
            "range": "± 104253",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80693505,
            "range": "± 2671889",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 81930782,
            "range": "± 71662",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 579679,
            "range": "± 3893",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4367377,
            "range": "± 13790",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 86461127,
            "range": "± 51662",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80641326,
            "range": "± 151441",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10041405,
            "range": "± 11326",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 26541148,
            "range": "± 15925",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 83670,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 83374326,
            "range": "± 72986",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 171536,
            "range": "± 178",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 173344,
            "range": "± 230",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 83741,
            "range": "± 246",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84635,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10051020,
            "range": "± 14004",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10395593,
            "range": "± 10182",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 86358257,
            "range": "± 146586",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 88193939,
            "range": "± 73140",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80598810,
            "range": "± 104306",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 83323004,
            "range": "± 59498",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 84325,
            "range": "± 570",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1163268,
            "range": "± 26692",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 21103179,
            "range": "± 73193",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 280086968,
            "range": "± 263336",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1171404354,
            "range": "± 3600975",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1657490091,
            "range": "± 7141296",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1941116,
            "range": "± 33073",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2095,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 20017176,
            "range": "± 510844",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6834584,
            "range": "± 237532",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6697519,
            "range": "± 273642",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3280929,
            "range": "± 10936",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 24192494,
            "range": "± 215703",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6644,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 226699,
            "range": "± 10114",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110781564,
            "range": "± 290378",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 13014125,
            "range": "± 289793",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 306507245,
            "range": "± 1547685",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2979612,
            "range": "± 22981",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 34107162,
            "range": "± 233808",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 5868668,
            "range": "± 134609",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 89198584,
            "range": "± 214996",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 74602724,
            "range": "± 137616",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 77299002,
            "range": "± 474444",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 176273,
            "range": "± 968",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 26718507,
            "range": "± 82298",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 166000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8205999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49548000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47514000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4fe8d25545c47c6a2cf7dacd912107a044bbc4c2",
          "message": "Merge pull request #713 from matyushkin/issue-689-component-graph\n\nfeat(document): add validated component dependency graph (#689)",
          "timestamp": "2026-07-16T22:49:21+08:00",
          "tree_id": "2c8b175a36c05cc7e25c08fc0776fecb38b7fa91",
          "url": "https://github.com/matyushkin/djvu-rs/commit/4fe8d25545c47c6a2cf7dacd912107a044bbc4c2"
        },
        "date": 1784214826757,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 96,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 151860,
            "range": "± 5390",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 157897,
            "range": "± 7393",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 765785,
            "range": "± 35169",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 578230,
            "range": "± 27549",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1024767,
            "range": "± 35777",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2717,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 8266971,
            "range": "± 232523",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3111980,
            "range": "± 133743",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2040438,
            "range": "± 70159",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 767320,
            "range": "± 28772",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 559799,
            "range": "± 18294",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 199652,
            "range": "± 6709",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 7363869,
            "range": "± 398452",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 516975,
            "range": "± 12690",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 1827382,
            "range": "± 69010",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3023255,
            "range": "± 91403",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 45004774,
            "range": "± 1580563",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 126060,
            "range": "± 7572",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 18930906,
            "range": "± 420086",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 7552919,
            "range": "± 242588",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2568500,
            "range": "± 117691",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 9380350,
            "range": "± 337990",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 5644946,
            "range": "± 205991",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 44812317,
            "range": "± 1009917",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 838044352,
            "range": "± 17052982",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 15227192,
            "range": "± 221424",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 321140112,
            "range": "± 2214253",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 15865005896,
            "range": "± 82518966",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 15432973,
            "range": "± 634790",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 12393497,
            "range": "± 320178",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 127946,
            "range": "± 6854",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 683743,
            "range": "± 23319",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 2982797,
            "range": "± 73098",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 12083737,
            "range": "± 548212",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 944583,
            "range": "± 36327",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 7811516,
            "range": "± 441798",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 7785929,
            "range": "± 106832",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5463985,
            "range": "± 71192",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 23190656,
            "range": "± 773891",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 65394913,
            "range": "± 1825360",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 61112251,
            "range": "± 1453930",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 3106078,
            "range": "± 110875",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 12178805,
            "range": "± 329492",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 61351470,
            "range": "± 2281896",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 65542660,
            "range": "± 1751043",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 62298807,
            "range": "± 946193",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 61580545,
            "range": "± 2474707",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3436161,
            "range": "± 61389",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 3515403,
            "range": "± 122977",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 62285487,
            "range": "± 2858346",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 58927685,
            "range": "± 1460204",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 57570855,
            "range": "± 1893927",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 578644,
            "range": "± 23793",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 3479249,
            "range": "± 42520",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 63021290,
            "range": "± 677764",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 58676200,
            "range": "± 501521",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 7589422,
            "range": "± 57302",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 19845946,
            "range": "± 201023",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 62263,
            "range": "± 1060",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 59633815,
            "range": "± 808793",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 126531,
            "range": "± 1135",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 129165,
            "range": "± 852",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 62149,
            "range": "± 1833",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 63638,
            "range": "± 3244",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 7759876,
            "range": "± 88229",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 7781906,
            "range": "± 81500",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 62814112,
            "range": "± 829676",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 63841211,
            "range": "± 785025",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 59492002,
            "range": "± 2617941",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 60539891,
            "range": "± 742199",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 64760,
            "range": "± 2758",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 895307,
            "range": "± 39633",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 16062502,
            "range": "± 200380",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 214314458,
            "range": "± 3863462",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 913445896,
            "range": "± 13945546",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1344726728,
            "range": "± 20593757",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2444535,
            "range": "± 58406",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 1246,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 15018051,
            "range": "± 793230",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 5338221,
            "range": "± 198150",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6240232,
            "range": "± 193398",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3290334,
            "range": "± 177576",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 22550606,
            "range": "± 742590",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6199,
            "range": "± 251",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 249123,
            "range": "± 13283",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110614190,
            "range": "± 2853806",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12815747,
            "range": "± 417775",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 280022868,
            "range": "± 7748611",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2455750,
            "range": "± 59155",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 31597820,
            "range": "± 1497892",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 4437162,
            "range": "± 119610",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 60175689,
            "range": "± 1773499",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 53441844,
            "range": "± 3164457",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 53382775,
            "range": "± 1740619",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 253128,
            "range": "± 6523",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 20217727,
            "range": "± 1368604",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 147000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6304000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 37147000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35405000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "33d24ad7362cf73fc0e9c652d06bd29b2ebb2b7d",
          "message": "Merge pull request #714 from matyushkin/issue-689-extract-closure\n\nfeat(djvm): extract-with-includes uses the component graph closure (#689)",
          "timestamp": "2026-07-16T23:21:18+08:00",
          "tree_id": "275bc7b773cf35a88c60c509ee4121a48243d731",
          "url": "https://github.com/matyushkin/djvu-rs/commit/33d24ad7362cf73fc0e9c652d06bd29b2ebb2b7d"
        },
        "date": 1784216819509,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 104,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 170305,
            "range": "± 596",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 163154,
            "range": "± 498",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 779178,
            "range": "± 2305",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 590272,
            "range": "± 7305",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1420409,
            "range": "± 21019",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2402,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10542826,
            "range": "± 93523",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3860405,
            "range": "± 16081",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2583655,
            "range": "± 49505",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 949760,
            "range": "± 3945",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 663697,
            "range": "± 9579",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 244723,
            "range": "± 2137",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 8952797,
            "range": "± 19788",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 571431,
            "range": "± 5715",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2166048,
            "range": "± 49292",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3427696,
            "range": "± 12111",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 50188310,
            "range": "± 1450086",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160330,
            "range": "± 1753",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24149556,
            "range": "± 628337",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 8550540,
            "range": "± 25558",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2994237,
            "range": "± 3729",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13499900,
            "range": "± 65733",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6610774,
            "range": "± 13057",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 53223740,
            "range": "± 158918",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 929204625,
            "range": "± 715531",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 18767620,
            "range": "± 15658",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 382373392,
            "range": "± 1132781",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 17244656525,
            "range": "± 123927300",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16446014,
            "range": "± 34383",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 17053302,
            "range": "± 78476",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 186132,
            "range": "± 506",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 975277,
            "range": "± 1630",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4227742,
            "range": "± 28388",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16839233,
            "range": "± 40887",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1005933,
            "range": "± 16400",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10715104,
            "range": "± 18573",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10706078,
            "range": "± 10523",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5454409,
            "range": "± 7857",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 26422883,
            "range": "± 262803",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 90087674,
            "range": "± 260516",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84090584,
            "range": "± 303490",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4352504,
            "range": "± 9871",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 17217317,
            "range": "± 69759",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84563286,
            "range": "± 400467",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 90332991,
            "range": "± 180668",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 86698691,
            "range": "± 86939",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 85632453,
            "range": "± 183766",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3473804,
            "range": "± 7886",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4460703,
            "range": "± 8280",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84154899,
            "range": "± 135823",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80858799,
            "range": "± 69120",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 80045520,
            "range": "± 137094",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 576623,
            "range": "± 1385",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4335246,
            "range": "± 10708",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 86687025,
            "range": "± 140519",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80777917,
            "range": "± 92332",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10613350,
            "range": "± 13187",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 27531369,
            "range": "± 27571",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 90076,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 83950531,
            "range": "± 82906",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 184912,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 173366,
            "range": "± 233",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 90082,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84443,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10623359,
            "range": "± 9497",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10422576,
            "range": "± 14768",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 86735731,
            "range": "± 190243",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 87783546,
            "range": "± 179234",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80891941,
            "range": "± 153680",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 81851674,
            "range": "± 68139",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 90881,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1170558,
            "range": "± 9773",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 22095482,
            "range": "± 46398",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 281750393,
            "range": "± 607614",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1178909645,
            "range": "± 1674944",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1665461540,
            "range": "± 2036482",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1947579,
            "range": "± 59076",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2110,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 19771036,
            "range": "± 254814",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6409510,
            "range": "± 68971",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6633141,
            "range": "± 334787",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3250847,
            "range": "± 11665",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 23661324,
            "range": "± 84391",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6548,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 223154,
            "range": "± 15584",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110753999,
            "range": "± 3720974",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12902000,
            "range": "± 17471",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 292616201,
            "range": "± 350667",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2629897,
            "range": "± 4027",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 32601169,
            "range": "± 81994",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6010736,
            "range": "± 14084",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 82631518,
            "range": "± 220343",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 70388260,
            "range": "± 136360",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 72089776,
            "range": "± 184542",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 169919,
            "range": "± 1954",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 26205253,
            "range": "± 60368",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8154000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49563000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47277000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e28795cba705b4418edd82a98f34bbc2ad80754b",
          "message": "Merge pull request #715 from matyushkin/issue-689-single-page-incl\n\nfeat(djvm): bundle single-page extraction with its INCL closure (#689)",
          "timestamp": "2026-07-16T23:48:38+08:00",
          "tree_id": "bf740e0ef9e382f05d5273dca8b2b13acec8fb22",
          "url": "https://github.com/matyushkin/djvu-rs/commit/e28795cba705b4418edd82a98f34bbc2ad80754b"
        },
        "date": 1784218465590,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 93,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 126060,
            "range": "± 664",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 169752,
            "range": "± 522",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 838796,
            "range": "± 2934",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 447183,
            "range": "± 22707",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1214479,
            "range": "± 18687",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2380,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10867886,
            "range": "± 78068",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 4109821,
            "range": "± 40210",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2714861,
            "range": "± 32847",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 1040646,
            "range": "± 12487",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 670825,
            "range": "± 2770",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 254644,
            "range": "± 6581",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9642435,
            "range": "± 45373",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 611789,
            "range": "± 2087",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2359883,
            "range": "± 16137",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3533991,
            "range": "± 5577",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 59421889,
            "range": "± 3058732",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 150195,
            "range": "± 1641",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24181688,
            "range": "± 422424",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 9607409,
            "range": "± 80090",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3200333,
            "range": "± 6991",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13077490,
            "range": "± 82520",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6960594,
            "range": "± 18176",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 56184416,
            "range": "± 1663217",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 968593659,
            "range": "± 998285",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19671253,
            "range": "± 21718",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 426698194,
            "range": "± 813645",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 19425377963,
            "range": "± 346316477",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16742150,
            "range": "± 64339",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 18586665,
            "range": "± 37252",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 186559,
            "range": "± 516",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 1065398,
            "range": "± 4739",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4613845,
            "range": "± 8385",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 18491005,
            "range": "± 40524",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1097118,
            "range": "± 16116",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10959676,
            "range": "± 23954",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10964500,
            "range": "± 520528",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 6040473,
            "range": "± 5658",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 28293476,
            "range": "± 154725",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 97530973,
            "range": "± 2876421",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 91761108,
            "range": "± 141665",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4433683,
            "range": "± 20037",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 17431134,
            "range": "± 161650",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 91578913,
            "range": "± 2726949",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 97519635,
            "range": "± 90327",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 94291041,
            "range": "± 198154",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 92594542,
            "range": "± 183270",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3786124,
            "range": "± 11553",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4742279,
            "range": "± 14391",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 91555494,
            "range": "± 614028",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 88359428,
            "range": "± 50030",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 86413517,
            "range": "± 89819",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 406987,
            "range": "± 4753",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4737119,
            "range": "± 7169",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 94409500,
            "range": "± 168575",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 88558987,
            "range": "± 104758",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10862913,
            "range": "± 10339",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 28694973,
            "range": "± 22813",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 90281,
            "range": "± 1838",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 91437996,
            "range": "± 107805",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 185776,
            "range": "± 759",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 188076,
            "range": "± 196",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 90197,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 90928,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10848683,
            "range": "± 69388",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10933586,
            "range": "± 24741",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 94387483,
            "range": "± 155319",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 94650146,
            "range": "± 196198",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 88492793,
            "range": "± 65128",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 88790152,
            "range": "± 348226",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 90919,
            "range": "± 1073",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1282291,
            "range": "± 5526",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 22675265,
            "range": "± 243416",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 309799035,
            "range": "± 6238759",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1248337229,
            "range": "± 4645300",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1740717598,
            "range": "± 8854211",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1926027,
            "range": "± 51282",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2211,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 16726304,
            "range": "± 131698",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6126029,
            "range": "± 69974",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6238088,
            "range": "± 77822",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3565304,
            "range": "± 100560",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 25790186,
            "range": "± 187133",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6943,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 149252,
            "range": "± 13613",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 121192695,
            "range": "± 1717780",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 13910041,
            "range": "± 31960",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 325464600,
            "range": "± 2701965",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2792777,
            "range": "± 11404",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 35111347,
            "range": "± 970525",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6390200,
            "range": "± 18053",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 90964426,
            "range": "± 657123",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 77098444,
            "range": "± 389641",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 79255318,
            "range": "± 154091",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 144637,
            "range": "± 518",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 28597509,
            "range": "± 80963",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 161000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8706000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53186000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51160000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d69d6800b4126e11b1e80662f62b2e1c4130ede1",
          "message": "Merge pull request #716 from matyushkin/issue-689-bundled-to-indirect\n\nfeat(djvm): add bundled -> indirect conversion preserving graph and names (#689)",
          "timestamp": "2026-07-17T00:28:56+08:00",
          "tree_id": "5093645c746086fe6d080ca4d2869e2e94ca6e32",
          "url": "https://github.com/matyushkin/djvu-rs/commit/d69d6800b4126e11b1e80662f62b2e1c4130ede1"
        },
        "date": 1784220878728,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 127766,
            "range": "± 2710",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 169033,
            "range": "± 1284",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 839927,
            "range": "± 5085",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 432821,
            "range": "± 22979",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1192274,
            "range": "± 9123",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2400,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10756558,
            "range": "± 358351",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 4101427,
            "range": "± 17581",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2603670,
            "range": "± 21394",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 1002851,
            "range": "± 5464",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 667012,
            "range": "± 2039",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 251983,
            "range": "± 788",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 10375994,
            "range": "± 178368",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 733220,
            "range": "± 2133",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2351795,
            "range": "± 13323",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3511886,
            "range": "± 10608",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 53166829,
            "range": "± 2702536",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 150219,
            "range": "± 557",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24214127,
            "range": "± 514734",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 9512964,
            "range": "± 23149",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3197695,
            "range": "± 7114",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 12970126,
            "range": "± 99272",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6945557,
            "range": "± 20019",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 56226291,
            "range": "± 204231",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 967857546,
            "range": "± 981042",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19614493,
            "range": "± 281988",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 422378695,
            "range": "± 513645",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 19008183081,
            "range": "± 29395282",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16900842,
            "range": "± 301434",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 18609267,
            "range": "± 58028",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 186602,
            "range": "± 2510",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 1066369,
            "range": "± 18009",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4621323,
            "range": "± 7194",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 18470184,
            "range": "± 55613",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1093655,
            "range": "± 18059",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10938866,
            "range": "± 24760",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 11151454,
            "range": "± 13994",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 6017760,
            "range": "± 14842",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 27918558,
            "range": "± 320913",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 97583439,
            "range": "± 3309059",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 91629762,
            "range": "± 100200",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4438579,
            "range": "± 13616",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 17430456,
            "range": "± 61230",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 91735910,
            "range": "± 211765",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 97708350,
            "range": "± 117077",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 94503672,
            "range": "± 510261",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 92891221,
            "range": "± 2299203",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3780541,
            "range": "± 4993",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4729955,
            "range": "± 5545",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 91588005,
            "range": "± 1990002",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 88500227,
            "range": "± 69552",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 86534079,
            "range": "± 131161",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 397801,
            "range": "± 4912",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4729437,
            "range": "± 4771",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 94283552,
            "range": "± 63989",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 88286349,
            "range": "± 80348",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10858244,
            "range": "± 11519",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 28678402,
            "range": "± 34436",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 90213,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 91163647,
            "range": "± 95818",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 185400,
            "range": "± 214",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 188055,
            "range": "± 617",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 90309,
            "range": "± 245",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 91125,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10849642,
            "range": "± 13519",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10935691,
            "range": "± 19765",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 94303442,
            "range": "± 74304",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 94636320,
            "range": "± 2940592",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 88469744,
            "range": "± 721353",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 88518125,
            "range": "± 174538",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 90824,
            "range": "± 582",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1279735,
            "range": "± 6799",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 22713157,
            "range": "± 76242",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 309999282,
            "range": "± 2939483",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1247700419,
            "range": "± 5299143",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1739899850,
            "range": "± 1511776",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2088244,
            "range": "± 139546",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2211,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 17637334,
            "range": "± 1162195",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 7084637,
            "range": "± 269109",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 7235400,
            "range": "± 373390",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3553862,
            "range": "± 9659",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 25752237,
            "range": "± 621928",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 7031,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 150370,
            "range": "± 12050",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 121154392,
            "range": "± 258035",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 13885978,
            "range": "± 34301",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 325344088,
            "range": "± 4593216",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2807504,
            "range": "± 61643",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 34818984,
            "range": "± 194694",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6295810,
            "range": "± 114346",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 90905380,
            "range": "± 157926",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 77006538,
            "range": "± 156052",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 79225458,
            "range": "± 1653456",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 144842,
            "range": "± 509",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 28653657,
            "range": "± 423713",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 160000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8763000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53621000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51588000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d0fc92ac4ec35068155195be445e3d9af1b9e79",
          "message": "Merge pull request #717 from matyushkin/issue-689-component-dedup\n\nfeat(djvm): safe byte-exact shared-component deduplication (#689)",
          "timestamp": "2026-07-17T01:20:17+08:00",
          "tree_id": "7edad7937099ee566bed6d69e7b7a8f53056bbb2",
          "url": "https://github.com/matyushkin/djvu-rs/commit/0d0fc92ac4ec35068155195be445e3d9af1b9e79"
        },
        "date": 1784223909252,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 169310,
            "range": "± 704",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 163137,
            "range": "± 900",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 780479,
            "range": "± 12749",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 585586,
            "range": "± 4838",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1381249,
            "range": "± 20837",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2451,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10629946,
            "range": "± 94672",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3877571,
            "range": "± 68384",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2577576,
            "range": "± 16724",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 950666,
            "range": "± 1618",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 660637,
            "range": "± 2151",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 244516,
            "range": "± 1129",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 8957825,
            "range": "± 104476",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 572134,
            "range": "± 24869",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2188940,
            "range": "± 15094",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3421303,
            "range": "± 16079",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 50360472,
            "range": "± 1275225",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160488,
            "range": "± 2007",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24175219,
            "range": "± 904646",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 8558736,
            "range": "± 43029",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2992126,
            "range": "± 8620",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13482732,
            "range": "± 71872",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6603363,
            "range": "± 26062",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 53436448,
            "range": "± 640398",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 934473259,
            "range": "± 1040806",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 18777839,
            "range": "± 28700",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 385598731,
            "range": "± 907435",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 17210092158,
            "range": "± 39855168",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16385026,
            "range": "± 94178",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 17004829,
            "range": "± 70755",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 186155,
            "range": "± 4843",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 974319,
            "range": "± 3332",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4220155,
            "range": "± 26963",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16865412,
            "range": "± 82193",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1005189,
            "range": "± 11214",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10705019,
            "range": "± 27925",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10712765,
            "range": "± 167836",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5454689,
            "range": "± 5461",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 26662256,
            "range": "± 386214",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 90138944,
            "range": "± 750595",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84342819,
            "range": "± 2734222",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4350797,
            "range": "± 13782",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 17162090,
            "range": "± 49624",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84277457,
            "range": "± 544077",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 90190597,
            "range": "± 470661",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 86658036,
            "range": "± 45524",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 85745735,
            "range": "± 110689",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3474057,
            "range": "± 4113",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4341292,
            "range": "± 7795",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84292616,
            "range": "± 136541",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80764179,
            "range": "± 159750",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 80224150,
            "range": "± 57278",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 576812,
            "range": "± 1312",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4346574,
            "range": "± 74435",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 86632131,
            "range": "± 179468",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80805185,
            "range": "± 546327",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10627447,
            "range": "± 220596",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 27533338,
            "range": "± 20369",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 90535,
            "range": "± 648",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 83865120,
            "range": "± 99568",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 185034,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 173581,
            "range": "± 152",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 90135,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84465,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10620693,
            "range": "± 7920",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10430438,
            "range": "± 167138",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 86648415,
            "range": "± 930914",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 87764710,
            "range": "± 75250",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80748363,
            "range": "± 50823",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 81998718,
            "range": "± 150452",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 90842,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1170857,
            "range": "± 6675",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 22030558,
            "range": "± 22474",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 281566352,
            "range": "± 482064",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1178715945,
            "range": "± 4941517",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1665904633,
            "range": "± 5968241",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2006687,
            "range": "± 22995",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2114,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 21008104,
            "range": "± 317595",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 7799877,
            "range": "± 130993",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 7600225,
            "range": "± 141869",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3252404,
            "range": "± 123577",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 23686236,
            "range": "± 72957",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6594,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 224188,
            "range": "± 7196",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110861015,
            "range": "± 796816",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12957732,
            "range": "± 34262",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 293042146,
            "range": "± 3169159",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2634421,
            "range": "± 7478",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 33109257,
            "range": "± 173697",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6028202,
            "range": "± 40948",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 83136614,
            "range": "± 260769",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 70691942,
            "range": "± 144770",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 72342653,
            "range": "± 1104279",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 171794,
            "range": "± 1416",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 26412550,
            "range": "± 113899",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8212000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49616000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47686000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fee8e0689a30fbace1b847cc55677191c7e65ba4",
          "message": "Merge pull request #718 from matyushkin/issue-689-page-delete-gc\n\nfeat(djvm): page deletion with unreachable-component GC policy (#689)",
          "timestamp": "2026-07-17T02:07:11+08:00",
          "tree_id": "4f23aab34c9faa373f9a5ac84462da7cd0e502b0",
          "url": "https://github.com/matyushkin/djvu-rs/commit/fee8e0689a30fbace1b847cc55677191c7e65ba4"
        },
        "date": 1784226825484,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 127029,
            "range": "± 616",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 168895,
            "range": "± 775",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 835626,
            "range": "± 8190",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 415459,
            "range": "± 16976",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1206147,
            "range": "± 7447",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2428,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 11026720,
            "range": "± 96086",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 4126334,
            "range": "± 16122",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2946362,
            "range": "± 64804",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 1004763,
            "range": "± 23168",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 666665,
            "range": "± 1734",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 255085,
            "range": "± 1107",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9855537,
            "range": "± 94167",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 610150,
            "range": "± 3694",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2364440,
            "range": "± 11130",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3505712,
            "range": "± 9838",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 67711712,
            "range": "± 2406799",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 150296,
            "range": "± 271",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24241814,
            "range": "± 43645",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 9597779,
            "range": "± 46376",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3195113,
            "range": "± 7876",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13192064,
            "range": "± 62853",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6962501,
            "range": "± 32985",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 56223040,
            "range": "± 142455",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 968844230,
            "range": "± 1233515",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19716901,
            "range": "± 275335",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 426666281,
            "range": "± 657994",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 19993899684,
            "range": "± 243694511",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16890826,
            "range": "± 90137",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 18629801,
            "range": "± 133634",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 186677,
            "range": "± 1050",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 1067486,
            "range": "± 4971",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4617153,
            "range": "± 6713",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 18432468,
            "range": "± 46204",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1094834,
            "range": "± 5100",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10934309,
            "range": "± 177780",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10930231,
            "range": "± 94504",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 6016953,
            "range": "± 8428",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 28195204,
            "range": "± 125128",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 97699122,
            "range": "± 1699321",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 91714450,
            "range": "± 656201",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4433814,
            "range": "± 6846",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 17533894,
            "range": "± 40249",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 91517897,
            "range": "± 171796",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 97370390,
            "range": "± 190777",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 94233707,
            "range": "± 45182",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 92473867,
            "range": "± 102048",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3780722,
            "range": "± 3255",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4729200,
            "range": "± 115109",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 91504351,
            "range": "± 107090",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 88311821,
            "range": "± 49332",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 86433480,
            "range": "± 156367",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 393750,
            "range": "± 6725",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4720766,
            "range": "± 9316",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 94426392,
            "range": "± 58869",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 88411653,
            "range": "± 78186",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10853113,
            "range": "± 8114",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 28694050,
            "range": "± 12861",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 90156,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 91477735,
            "range": "± 103397",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 185368,
            "range": "± 311",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 187866,
            "range": "± 248",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 90425,
            "range": "± 265",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 91429,
            "range": "± 2505",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10850409,
            "range": "± 18707",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10951580,
            "range": "± 56550",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 94466391,
            "range": "± 228215",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 94712710,
            "range": "± 427432",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 88449416,
            "range": "± 92088",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 88628358,
            "range": "± 212304",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 90861,
            "range": "± 196",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1285711,
            "range": "± 14796",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 22705628,
            "range": "± 31600",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 309401410,
            "range": "± 354566",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1247478188,
            "range": "± 3037868",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1739141312,
            "range": "± 1361430",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1854912,
            "range": "± 96983",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2210,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 16679040,
            "range": "± 204919",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6042219,
            "range": "± 77282",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6057117,
            "range": "± 85436",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3558484,
            "range": "± 66435",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 25846546,
            "range": "± 161487",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6934,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 149800,
            "range": "± 4748",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 121260250,
            "range": "± 2184925",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 13887370,
            "range": "± 84210",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 326017015,
            "range": "± 1876728",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2795140,
            "range": "± 10861",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 34795523,
            "range": "± 175735",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6297560,
            "range": "± 24653",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 90967116,
            "range": "± 831824",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 76936111,
            "range": "± 184883",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 79151302,
            "range": "± 235870",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 150801,
            "range": "± 342",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 28805965,
            "range": "± 124123",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 160000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8783000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53584000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51491000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6e7250f51157b19b0d9af4f5e7d872610a47188",
          "message": "Merge pull request #720 from matyushkin/issue-690-zip-streaming\n\nfeat(export): bound CBZ/EPUB writer memory to active page state (#690)",
          "timestamp": "2026-07-19T01:47:49+08:00",
          "tree_id": "8614e2cb0ad319dcf1b15226c81dc3417dfb2b6e",
          "url": "https://github.com/matyushkin/djvu-rs/commit/e6e7250f51157b19b0d9af4f5e7d872610a47188"
        },
        "date": 1784398362531,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 175547,
            "range": "± 430",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 162171,
            "range": "± 423",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 779948,
            "range": "± 2012",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 589033,
            "range": "± 7129",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1402230,
            "range": "± 19724",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2434,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10496449,
            "range": "± 87337",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3840978,
            "range": "± 35306",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2585502,
            "range": "± 13977",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 952652,
            "range": "± 5840",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 662094,
            "range": "± 7880",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 244365,
            "range": "± 748",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 8987137,
            "range": "± 17429",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 572534,
            "range": "± 1338",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2175347,
            "range": "± 57091",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3429754,
            "range": "± 11923",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 50742578,
            "range": "± 1476445",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160695,
            "range": "± 2402",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24152394,
            "range": "± 149676",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 8595408,
            "range": "± 47603",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2994337,
            "range": "± 4431",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13471748,
            "range": "± 69074",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6629807,
            "range": "± 18864",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 53317767,
            "range": "± 243678",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 933297866,
            "range": "± 4365629",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 18744132,
            "range": "± 39322",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 381802029,
            "range": "± 961898",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 17058645974,
            "range": "± 10166424",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16569811,
            "range": "± 69775",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 16980493,
            "range": "± 83725",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 172109,
            "range": "± 1187",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 972784,
            "range": "± 2486",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4205661,
            "range": "± 13593",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16793407,
            "range": "± 60928",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1024491,
            "range": "± 16786",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10183894,
            "range": "± 14665",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10183765,
            "range": "± 42883",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5444748,
            "range": "± 37371",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 25667282,
            "range": "± 133943",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 91911262,
            "range": "± 231301",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84143029,
            "range": "± 444547",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4108373,
            "range": "± 7668",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16390866,
            "range": "± 70186",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84119814,
            "range": "± 235761",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 92014588,
            "range": "± 469820",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 88567706,
            "range": "± 168934",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 85969964,
            "range": "± 66787",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3457458,
            "range": "± 6535",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4534204,
            "range": "± 5090",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84308164,
            "range": "± 118125",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80873201,
            "range": "± 49895",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 80220410,
            "range": "± 199664",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 574308,
            "range": "± 532",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4526630,
            "range": "± 4442",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 88599935,
            "range": "± 40450",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80887137,
            "range": "± 22122",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10049599,
            "range": "± 12307",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 26507527,
            "range": "± 77675",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 83405,
            "range": "± 250",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 85962513,
            "range": "± 218503",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 170887,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 176862,
            "range": "± 474",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 83311,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 86185,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10049962,
            "range": "± 11097",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10149713,
            "range": "± 11556",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 88610883,
            "range": "± 72658",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 87691001,
            "range": "± 222199",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80889978,
            "range": "± 40675",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 81923632,
            "range": "± 101321",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 84141,
            "range": "± 1726",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1153830,
            "range": "± 12762",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 21217594,
            "range": "± 33944",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 281023775,
            "range": "± 677702",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1158958078,
            "range": "± 3311467",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1647359568,
            "range": "± 749957",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2037588,
            "range": "± 44973",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2112,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 20505304,
            "range": "± 399667",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6678576,
            "range": "± 101643",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6813914,
            "range": "± 263035",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3258686,
            "range": "± 28619",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 24202277,
            "range": "± 160048",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6618,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 220741,
            "range": "± 12759",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110999485,
            "range": "± 364195",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12835713,
            "range": "± 92331",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 304342898,
            "range": "± 1563818",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2602715,
            "range": "± 16335",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 33396929,
            "range": "± 200210",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 5852598,
            "range": "± 108342",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 89272542,
            "range": "± 873571",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 74171722,
            "range": "± 240493",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 76843557,
            "range": "± 343743",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 159431,
            "range": "± 1006",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 26943454,
            "range": "± 170977",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8249000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49488000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47631000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c6835c42c2f59757838bbc6b0d00e99c7644393",
          "message": "Merge pull request #722 from matyushkin/issue-690-progress-cancel\n\nfeat(export): uniform progress/cancellation observer and atomic CLI output (#690)",
          "timestamp": "2026-07-19T02:52:27+08:00",
          "tree_id": "17e6c0565c5155eb93a323160399588ded67ce1e",
          "url": "https://github.com/matyushkin/djvu-rs/commit/1c6835c42c2f59757838bbc6b0d00e99c7644393"
        },
        "date": 1784402258862,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 167599,
            "range": "± 1115",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 172222,
            "range": "± 1655",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 777951,
            "range": "± 6320",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 586355,
            "range": "± 6584",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1419574,
            "range": "± 23336",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2476,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10546622,
            "range": "± 62367",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3866646,
            "range": "± 63016",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2604116,
            "range": "± 74952",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 958653,
            "range": "± 3096",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 668816,
            "range": "± 6525",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 244229,
            "range": "± 1716",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 8940293,
            "range": "± 42370",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 570019,
            "range": "± 2051",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2177146,
            "range": "± 37640",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3442525,
            "range": "± 8770",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 51343702,
            "range": "± 1413229",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160610,
            "range": "± 6376",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24214299,
            "range": "± 379658",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 8565114,
            "range": "± 35089",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2992299,
            "range": "± 5055",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13506407,
            "range": "± 332157",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6606051,
            "range": "± 30478",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 53447838,
            "range": "± 381973",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 932401843,
            "range": "± 793029",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 18737438,
            "range": "± 25399",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 383758120,
            "range": "± 846643",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 17092599577,
            "range": "± 31765550",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16543436,
            "range": "± 50145",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 16979003,
            "range": "± 170805",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 172043,
            "range": "± 557",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 973127,
            "range": "± 3665",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4208207,
            "range": "± 62388",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16793515,
            "range": "± 26677",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1024526,
            "range": "± 30996",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10181019,
            "range": "± 28129",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10204738,
            "range": "± 8717",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5439030,
            "range": "± 70191",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 25816117,
            "range": "± 110486",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 91921634,
            "range": "± 316749",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84168409,
            "range": "± 256180",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4101576,
            "range": "± 7214",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16404421,
            "range": "± 40206",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84374174,
            "range": "± 1140901",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 92187382,
            "range": "± 349653",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 88597588,
            "range": "± 91826",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 85810171,
            "range": "± 35308",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3456152,
            "range": "± 3459",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4442616,
            "range": "± 5327",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84324400,
            "range": "± 274747",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80829032,
            "range": "± 233984",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 80462052,
            "range": "± 34354",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 572308,
            "range": "± 374",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4438993,
            "range": "± 13644",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 88502483,
            "range": "± 1150810",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80862447,
            "range": "± 69601",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10061508,
            "range": "± 13351",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 26575869,
            "range": "± 20171",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 83331,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 85908508,
            "range": "± 60820",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 171500,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 172695,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 83263,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84273,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10039444,
            "range": "± 23182",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10143135,
            "range": "± 9954",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 88561441,
            "range": "± 104943",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 87750945,
            "range": "± 1279066",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80913549,
            "range": "± 175635",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 82201918,
            "range": "± 93342",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 84085,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1154673,
            "range": "± 11397",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 21238633,
            "range": "± 40080",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 280852157,
            "range": "± 571212",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1157311011,
            "range": "± 2078732",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1651992778,
            "range": "± 1030275",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1888288,
            "range": "± 16442",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2112,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 19717344,
            "range": "± 191348",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6771735,
            "range": "± 95098",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6617385,
            "range": "± 96905",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3266351,
            "range": "± 4705",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 24199933,
            "range": "± 68538",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6547,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 221848,
            "range": "± 8774",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110722979,
            "range": "± 529634",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12808341,
            "range": "± 39634",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 303566508,
            "range": "± 2012598",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2594707,
            "range": "± 22117",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 33143478,
            "range": "± 101546",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 5817204,
            "range": "± 24454",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 89222109,
            "range": "± 1253053",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 74170470,
            "range": "± 204266",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 76869476,
            "range": "± 128698",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 172768,
            "range": "± 1140",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 26381964,
            "range": "± 432452",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 165000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8228999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49322000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49935000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2db57c6373fda92218aefaf7e3d755d07ec42abb",
          "message": "Merge pull request #723 from matyushkin/issue-690-tiff-g4-twopass\n\nfeat(tiff): two-pass bilevel G4 export bounds memory to one page (#690)",
          "timestamp": "2026-07-19T03:43:40+08:00",
          "tree_id": "c70e6ddd8cd55dab86fdfcf65dac7fb63a1fef5c",
          "url": "https://github.com/matyushkin/djvu-rs/commit/2db57c6373fda92218aefaf7e3d755d07ec42abb"
        },
        "date": 1784405238137,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 152729,
            "range": "± 1076",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 153608,
            "range": "± 1523",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 737593,
            "range": "± 8310",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 559063,
            "range": "± 4106",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 976946,
            "range": "± 7738",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2570,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 7923616,
            "range": "± 31749",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 2999090,
            "range": "± 12292",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 1966073,
            "range": "± 9180",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 736655,
            "range": "± 2250",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 552191,
            "range": "± 2749",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 192410,
            "range": "± 1249",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 7149538,
            "range": "± 25462",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 503220,
            "range": "± 2139",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 1763502,
            "range": "± 25978",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 2941177,
            "range": "± 15841",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 43784065,
            "range": "± 168837",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 121066,
            "range": "± 785",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 18280791,
            "range": "± 115814",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 7289499,
            "range": "± 162433",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2486434,
            "range": "± 51000",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 9100249,
            "range": "± 56828",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 5465748,
            "range": "± 84262",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 43173826,
            "range": "± 655227",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 798668375,
            "range": "± 4289541",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 14833302,
            "range": "± 172563",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 311652567,
            "range": "± 336821",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 15168534051,
            "range": "± 26427324",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 15197797,
            "range": "± 52007",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 11943101,
            "range": "± 197071",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 125059,
            "range": "± 797",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 666736,
            "range": "± 3830",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 2905185,
            "range": "± 49588",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 11752217,
            "range": "± 69002",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 950064,
            "range": "± 4228",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 7544575,
            "range": "± 246300",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 7567960,
            "range": "± 44139",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5239476,
            "range": "± 98830",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 22408898,
            "range": "± 172908",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 62893625,
            "range": "± 459979",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 58806265,
            "range": "± 1684109",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 3045652,
            "range": "± 71074",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 12006389,
            "range": "± 210486",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 58916900,
            "range": "± 1158323",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 62543801,
            "range": "± 323661",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 59708618,
            "range": "± 121690",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 59803165,
            "range": "± 65127",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3293719,
            "range": "± 4640",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 3963305,
            "range": "± 59552",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 58553989,
            "range": "± 135557",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 55994875,
            "range": "± 186772",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 55527416,
            "range": "± 312632",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 557196,
            "range": "± 773",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 3935320,
            "range": "± 6751",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 59522624,
            "range": "± 69299",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 55753800,
            "range": "± 227992",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 7389787,
            "range": "± 35646",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 19244974,
            "range": "± 14639",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 60079,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 56994547,
            "range": "± 937516",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 123131,
            "range": "± 2142",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 124830,
            "range": "± 498",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 60128,
            "range": "± 847",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 60562,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 7390115,
            "range": "± 8203",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 7506152,
            "range": "± 10156",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 59588644,
            "range": "± 148193",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 59880410,
            "range": "± 486958",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 55743556,
            "range": "± 92818",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 55000478,
            "range": "± 943043",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 60984,
            "range": "± 373",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 851518,
            "range": "± 6619",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 15355228,
            "range": "± 43349",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 200661260,
            "range": "± 434582",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 870383888,
            "range": "± 7464979",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1278496909,
            "range": "± 5706413",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2365521,
            "range": "± 17970",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 1252,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 14454093,
            "range": "± 105892",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 5208358,
            "range": "± 25284",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 5993527,
            "range": "± 24377",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3140850,
            "range": "± 40026",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 21847977,
            "range": "± 115337",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6039,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 238843,
            "range": "± 6524",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 108413243,
            "range": "± 2069682",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12368198,
            "range": "± 102655",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 275845325,
            "range": "± 2840531",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2401130,
            "range": "± 18059",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 30518112,
            "range": "± 956956",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 4357570,
            "range": "± 36321",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 57683555,
            "range": "± 409955",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 51031928,
            "range": "± 272582",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 51149440,
            "range": "± 745316",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 238730,
            "range": "± 1232",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 19284912,
            "range": "± 390493",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 125000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6136000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 36123000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 33981000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51a099ba2ac6c4ef7bfbe31a729998a570cef577",
          "message": "Merge pull request #724 from matyushkin/issue-690-djvm-spooled\n\nfeat(djvm): spooled streaming bundle writer with bounded memory (#690)",
          "timestamp": "2026-07-19T04:24:38+08:00",
          "tree_id": "d1bc17acbb4cb5d48529f88773f59c4b2c95c23d",
          "url": "https://github.com/matyushkin/djvu-rs/commit/51a099ba2ac6c4ef7bfbe31a729998a570cef577"
        },
        "date": 1784407841477,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 126297,
            "range": "± 1445",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 169458,
            "range": "± 1010",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 832979,
            "range": "± 2713",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 417731,
            "range": "± 28646",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1254189,
            "range": "± 39429",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2367,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10966808,
            "range": "± 579294",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 4111206,
            "range": "± 7746",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2687584,
            "range": "± 115137",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 1021790,
            "range": "± 9514",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 675522,
            "range": "± 2341",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 255864,
            "range": "± 6550",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9720134,
            "range": "± 29693",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 606702,
            "range": "± 13846",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2415858,
            "range": "± 20150",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3506521,
            "range": "± 12651",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 56382228,
            "range": "± 1571849",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 150393,
            "range": "± 6664",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24212480,
            "range": "± 73863",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 9544140,
            "range": "± 32060",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3195518,
            "range": "± 186556",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13110357,
            "range": "± 42025",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6954889,
            "range": "± 252026",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 56197438,
            "range": "± 356280",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 967461736,
            "range": "± 2243497",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19638698,
            "range": "± 163755",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 425950798,
            "range": "± 5695754",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 19753360133,
            "range": "± 41156636",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16850305,
            "range": "± 492892",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 18515272,
            "range": "± 140282",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 186651,
            "range": "± 769",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 1067660,
            "range": "± 11301",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4623863,
            "range": "± 7416",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 18518992,
            "range": "± 22372",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1097328,
            "range": "± 19873",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10888168,
            "range": "± 39554",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10906143,
            "range": "± 187130",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5997674,
            "range": "± 4686",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 28270475,
            "range": "± 1087190",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 97242844,
            "range": "± 2228016",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 91426129,
            "range": "± 1664943",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4412801,
            "range": "± 17666",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 17835738,
            "range": "± 121800",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 91464492,
            "range": "± 219593",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 97223204,
            "range": "± 189017",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 93981201,
            "range": "± 48059",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 92798445,
            "range": "± 281157",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3762101,
            "range": "± 24289",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4736408,
            "range": "± 7044",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 91491002,
            "range": "± 70621",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 88240833,
            "range": "± 49249",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 86341001,
            "range": "± 2624734",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 403837,
            "range": "± 11983",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4729663,
            "range": "± 3966",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 94107465,
            "range": "± 57814",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 88251392,
            "range": "± 226672",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10804282,
            "range": "± 176555",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 29127647,
            "range": "± 260030",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 90193,
            "range": "± 1206",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 91382189,
            "range": "± 416327",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 185260,
            "range": "± 220",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 202694,
            "range": "± 4830",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 90237,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 98867,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10801427,
            "range": "± 11242",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 11692212,
            "range": "± 29020",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 94123586,
            "range": "± 124882",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 94602856,
            "range": "± 49755",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 88284600,
            "range": "± 55906",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 88448706,
            "range": "± 531874",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 92021,
            "range": "± 708",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1286194,
            "range": "± 13730",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 23319737,
            "range": "± 185919",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 310099511,
            "range": "± 159320",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1255144471,
            "range": "± 7011369",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1741379957,
            "range": "± 6997780",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2190393,
            "range": "± 29898",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2208,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 17074164,
            "range": "± 1274238",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6252299,
            "range": "± 71366",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6339866,
            "range": "± 443097",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3585363,
            "range": "± 11633",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 26256239,
            "range": "± 106565",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6995,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 151211,
            "range": "± 8444",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 121757611,
            "range": "± 207284",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 13895098,
            "range": "± 67859",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 329903347,
            "range": "± 2652579",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2780598,
            "range": "± 12002",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 35919945,
            "range": "± 237191",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6303353,
            "range": "± 28317",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 90907748,
            "range": "± 3166674",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 76886916,
            "range": "± 172333",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 79075065,
            "range": "± 337681",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 145415,
            "range": "± 1979",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 28759816,
            "range": "± 1191404",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 160000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8787000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53663000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51396000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "120649205511268555697aba475e24714d24012c",
          "message": "Merge pull request #725 from matyushkin/issue-690-async-failure-tests\n\nfeat(export): async writer adapters, injected-failure tests, memory smoke (#690)",
          "timestamp": "2026-07-19T05:42:04+08:00",
          "tree_id": "e69689a8ace8d51286e0dce9b3316843b523d21d",
          "url": "https://github.com/matyushkin/djvu-rs/commit/120649205511268555697aba475e24714d24012c"
        },
        "date": 1784412465252,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 104,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 171467,
            "range": "± 677",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 162441,
            "range": "± 917",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 778678,
            "range": "± 1371",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 595627,
            "range": "± 5919",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1342206,
            "range": "± 38010",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2404,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 11345145,
            "range": "± 63866",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3943268,
            "range": "± 22914",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2999855,
            "range": "± 45046",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 962043,
            "range": "± 16219",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 671317,
            "range": "± 14669",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 246605,
            "range": "± 867",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9848149,
            "range": "± 101706",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 666432,
            "range": "± 30188",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2571878,
            "range": "± 89173",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3449341,
            "range": "± 96651",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 73989685,
            "range": "± 3137324",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160207,
            "range": "± 1492",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24450329,
            "range": "± 686748",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 8851014,
            "range": "± 295973",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3001105,
            "range": "± 71562",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 14202843,
            "range": "± 283732",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6784478,
            "range": "± 38603",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 54216453,
            "range": "± 162053",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 937484041,
            "range": "± 1246213",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19133070,
            "range": "± 642902",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 395901294,
            "range": "± 4208021",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 18704682829,
            "range": "± 48918853",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 18901220,
            "range": "± 394819",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 17362451,
            "range": "± 468217",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 174150,
            "range": "± 620",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 976876,
            "range": "± 28680",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4233732,
            "range": "± 32416",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 17026533,
            "range": "± 39647",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1030413,
            "range": "± 8293",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10366878,
            "range": "± 29606",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10377148,
            "range": "± 54058",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5546413,
            "range": "± 17026",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 27198648,
            "range": "± 244386",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 92458285,
            "range": "± 392859",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84709544,
            "range": "± 406271",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4132501,
            "range": "± 14082",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16679815,
            "range": "± 324227",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84828497,
            "range": "± 302056",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 92673738,
            "range": "± 1132481",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 88692217,
            "range": "± 262524",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 85981675,
            "range": "± 304350",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3486297,
            "range": "± 14329",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4602572,
            "range": "± 57195",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84957122,
            "range": "± 128642",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80813259,
            "range": "± 50254",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 80103549,
            "range": "± 39071",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 579210,
            "range": "± 1471",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4609146,
            "range": "± 11208",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 88621735,
            "range": "± 130451",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80904854,
            "range": "± 841920",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10072946,
            "range": "± 275984",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 26613596,
            "range": "± 46015",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 83328,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 86272673,
            "range": "± 200796",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 170748,
            "range": "± 238",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 173168,
            "range": "± 4090",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 83343,
            "range": "± 119",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84351,
            "range": "± 139",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10062111,
            "range": "± 7868",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10342091,
            "range": "± 19326",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 88570141,
            "range": "± 64979",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 87831076,
            "range": "± 83540",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80856442,
            "range": "± 308357",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 82131124,
            "range": "± 101164",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 83985,
            "range": "± 2585",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1160548,
            "range": "± 22191",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 21623822,
            "range": "± 15744",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 281763955,
            "range": "± 2464537",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1163412209,
            "range": "± 3891274",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1655308342,
            "range": "± 5583211",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2293175,
            "range": "± 101739",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2111,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 21551281,
            "range": "± 719375",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 8642771,
            "range": "± 299457",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 8472148,
            "range": "± 365914",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3309784,
            "range": "± 10286",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 25577749,
            "range": "± 841921",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6591,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 229042,
            "range": "± 19790",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 112588375,
            "range": "± 1993555",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12900679,
            "range": "± 58114",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 313324103,
            "range": "± 3365227",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2638325,
            "range": "± 16621",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 36052962,
            "range": "± 371208",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 5982512,
            "range": "± 262908",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 89797664,
            "range": "± 536861",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 74754465,
            "range": "± 678091",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 77505911,
            "range": "± 929815",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 159858,
            "range": "± 2973",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 26938737,
            "range": "± 434260",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 167000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8813000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 50151000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 48097000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "779865c7b098de48ffc798a620256a90e61b22b6",
          "message": "Merge pull request #726 from matyushkin/issue-696-inspect\n\nfeat(cli): add `djvu inspect` with offset-aware structural JSON (#696)",
          "timestamp": "2026-07-19T06:50:31+08:00",
          "tree_id": "8495048dc6235d3045fa4520041851959c21ff37",
          "url": "https://github.com/matyushkin/djvu-rs/commit/779865c7b098de48ffc798a620256a90e61b22b6"
        },
        "date": 1784416545482,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 174923,
            "range": "± 1044",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 162539,
            "range": "± 2488",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 760064,
            "range": "± 4074",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 585950,
            "range": "± 2008",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1380378,
            "range": "± 14077",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2390,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10944152,
            "range": "± 93997",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3926071,
            "range": "± 18528",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2646382,
            "range": "± 27180",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 965134,
            "range": "± 4707",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 674373,
            "range": "± 2176",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 247821,
            "range": "± 2810",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9107643,
            "range": "± 86753",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 577202,
            "range": "± 7818",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2219138,
            "range": "± 28806",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3455434,
            "range": "± 41242",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 55312197,
            "range": "± 1855780",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 164407,
            "range": "± 15324",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24205000,
            "range": "± 58381",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 9821823,
            "range": "± 28014",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3142748,
            "range": "± 9930",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13644426,
            "range": "± 85791",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6733826,
            "range": "± 35792",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 55069043,
            "range": "± 548256",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 938690306,
            "range": "± 1309469",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19771864,
            "range": "± 32493",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 438916425,
            "range": "± 1369755",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 17948426896,
            "range": "± 25327037",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16714954,
            "range": "± 58360",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 17170145,
            "range": "± 206394",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 186172,
            "range": "± 314",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 976727,
            "range": "± 1592",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4225646,
            "range": "± 7275",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16911947,
            "range": "± 75269",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1006992,
            "range": "± 19118",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10737902,
            "range": "± 56033",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10738769,
            "range": "± 10056",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5458607,
            "range": "± 7257",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 26995053,
            "range": "± 190441",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 90097333,
            "range": "± 214711",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84246489,
            "range": "± 529750",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4350716,
            "range": "± 17944",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 17336627,
            "range": "± 157890",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84324146,
            "range": "± 166060",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 90192722,
            "range": "± 75178",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 86614805,
            "range": "± 67226",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 85615858,
            "range": "± 203318",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3461383,
            "range": "± 4038",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4612973,
            "range": "± 4981",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84475168,
            "range": "± 97572",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80823811,
            "range": "± 191072",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 80170892,
            "range": "± 1172488",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 574438,
            "range": "± 1666",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4368575,
            "range": "± 7112",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 86612339,
            "range": "± 218381",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80754562,
            "range": "± 59991",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10625543,
            "range": "± 17693",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 27578951,
            "range": "± 17621",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 90198,
            "range": "± 354",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 83841856,
            "range": "± 187781",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 185954,
            "range": "± 952",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 173289,
            "range": "± 189",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 90262,
            "range": "± 463",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84622,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10638215,
            "range": "± 68318",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10634246,
            "range": "± 26284",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 86586263,
            "range": "± 76922",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 87686748,
            "range": "± 75359",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80784550,
            "range": "± 175164",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 81892087,
            "range": "± 30574",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 90836,
            "range": "± 218",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1169221,
            "range": "± 8002",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 22221791,
            "range": "± 46799",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 281221238,
            "range": "± 366133",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1180149770,
            "range": "± 1038550",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1682235545,
            "range": "± 838340",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1980955,
            "range": "± 12098",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2112,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 21104872,
            "range": "± 192805",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 7920925,
            "range": "± 122507",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 7608088,
            "range": "± 91866",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3253903,
            "range": "± 13687",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 23822737,
            "range": "± 156433",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6704,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 224066,
            "range": "± 10461",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 111010683,
            "range": "± 422291",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12955247,
            "range": "± 33786",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 294956705,
            "range": "± 665226",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2644207,
            "range": "± 26157",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 33452942,
            "range": "± 184905",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6004748,
            "range": "± 11570",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 84715665,
            "range": "± 351574",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 71827353,
            "range": "± 979297",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 73716255,
            "range": "± 123004",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 179957,
            "range": "± 1172",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 27524109,
            "range": "± 84356",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 165000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8177000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49584000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47657000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "583f66ab0fe4edce7068f7b42d566e51f73c4629",
          "message": "Merge pull request #727 from matyushkin/issue-696-validate\n\nfeat(cli): layered `djvu validate` with structural/dependency/codec findings (#696)",
          "timestamp": "2026-07-19T08:04:34+08:00",
          "tree_id": "3247295060cb6ec46abe9994f4cbde1b1277d3c7",
          "url": "https://github.com/matyushkin/djvu-rs/commit/583f66ab0fe4edce7068f7b42d566e51f73c4629"
        },
        "date": 1784420971169,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 169363,
            "range": "± 4310",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 161469,
            "range": "± 884",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 761074,
            "range": "± 1860",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 583278,
            "range": "± 1431",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1410156,
            "range": "± 12065",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2432,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10768572,
            "range": "± 37328",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3875701,
            "range": "± 20712",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2607185,
            "range": "± 10816",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 955640,
            "range": "± 2663",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 665576,
            "range": "± 2025",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 243257,
            "range": "± 655",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9015907,
            "range": "± 39459",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 571988,
            "range": "± 1571",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2190492,
            "range": "± 6153",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3442439,
            "range": "± 12573",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 50364328,
            "range": "± 1077931",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 161048,
            "range": "± 782",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24114204,
            "range": "± 354673",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 9784788,
            "range": "± 44121",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3138470,
            "range": "± 59606",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13401778,
            "range": "± 53577",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6712191,
            "range": "± 28611",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 54505355,
            "range": "± 280032",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 940134763,
            "range": "± 871915",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19550162,
            "range": "± 92890",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 431615790,
            "range": "± 428108",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 17315120775,
            "range": "± 28808532",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16589302,
            "range": "± 95593",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 16941305,
            "range": "± 40802",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 178599,
            "range": "± 265",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 972730,
            "range": "± 2323",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4208333,
            "range": "± 5556",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16800660,
            "range": "± 22520",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1003489,
            "range": "± 20234",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10706018,
            "range": "± 20403",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10700128,
            "range": "± 17995",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5471359,
            "range": "± 5124",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 26536413,
            "range": "± 250264",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 89103164,
            "range": "± 1497990",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84181558,
            "range": "± 142578",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4342987,
            "range": "± 20369",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16588927,
            "range": "± 129164",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84173987,
            "range": "± 229035",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 89306690,
            "range": "± 116378",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 85695863,
            "range": "± 101565",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 86697797,
            "range": "± 157631",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3476681,
            "range": "± 2993",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4352674,
            "range": "± 4391",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84012695,
            "range": "± 86929",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80507716,
            "range": "± 23100",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 81840974,
            "range": "± 71078",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 576805,
            "range": "± 814",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4359205,
            "range": "± 15612",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 85666728,
            "range": "± 122824",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80577000,
            "range": "± 61927",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10597464,
            "range": "± 8315",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 27031981,
            "range": "± 39289",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 86468,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 82989068,
            "range": "± 29748",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 177262,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 179317,
            "range": "± 1097",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 86463,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 87377,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10589751,
            "range": "± 19200",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10772109,
            "range": "± 10441",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 85668105,
            "range": "± 43612",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 88315956,
            "range": "± 29426",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80489121,
            "range": "± 27347",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 83416514,
            "range": "± 43468",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 87196,
            "range": "± 1468",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1217614,
            "range": "± 9861",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 21514570,
            "range": "± 22021",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 289550261,
            "range": "± 643527",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1180421984,
            "range": "± 1003268",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1699881513,
            "range": "± 1550726",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1983626,
            "range": "± 36776",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2110,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 20518253,
            "range": "± 131537",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 7468209,
            "range": "± 154526",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 7476896,
            "range": "± 90274",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3249947,
            "range": "± 4945",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 23703329,
            "range": "± 56884",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6920,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 227247,
            "range": "± 9120",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110665322,
            "range": "± 311732",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12903004,
            "range": "± 19318",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 295142983,
            "range": "± 291565",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2633897,
            "range": "± 5739",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 32795251,
            "range": "± 123890",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 5965277,
            "range": "± 14547",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 83978501,
            "range": "± 161524",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 71926350,
            "range": "± 150576",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 73392932,
            "range": "± 130846",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 173199,
            "range": "± 1218",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 27203781,
            "range": "± 72339",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8212000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49336000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47174000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "616f2fe00ef3aef74cb7c81702cdd3faacea49c0",
          "message": "Merge pull request #728 from matyushkin/issue-696-semantic-diff\n\nfeat(cli): add `djvu diff` semantic document comparison (#696)",
          "timestamp": "2026-07-19T08:38:03+08:00",
          "tree_id": "023d7a4ddbe85a5730425088f3926857ba4bb16b",
          "url": "https://github.com/matyushkin/djvu-rs/commit/616f2fe00ef3aef74cb7c81702cdd3faacea49c0"
        },
        "date": 1784422830842,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 124922,
            "range": "± 292",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 137272,
            "range": "± 9009",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 616988,
            "range": "± 1586",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 461386,
            "range": "± 2472",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1113230,
            "range": "± 46890",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2086,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 7922449,
            "range": "± 546636",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 2623505,
            "range": "± 102531",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 1737941,
            "range": "± 7739",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 639846,
            "range": "± 18910",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 496243,
            "range": "± 1705",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 167545,
            "range": "± 489",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 6144442,
            "range": "± 441430",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 448779,
            "range": "± 868",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 1546274,
            "range": "± 49165",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 2444155,
            "range": "± 3760",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 38316165,
            "range": "± 357691",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 104926,
            "range": "± 303",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 16251379,
            "range": "± 1243142",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 6222534,
            "range": "± 25556",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 1878473,
            "range": "± 94019",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 7279304,
            "range": "± 31331",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 4377140,
            "range": "± 24972",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 35216426,
            "range": "± 1243055",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 762695071,
            "range": "± 16248011",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 12281161,
            "range": "± 73360",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 306632234,
            "range": "± 22381586",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 13542449018,
            "range": "± 133308109",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 12936302,
            "range": "± 83219",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 10588347,
            "range": "± 623035",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 105884,
            "range": "± 1120",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 585013,
            "range": "± 24924",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 2527880,
            "range": "± 208104",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 9814846,
            "range": "± 26390",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 776004,
            "range": "± 53438",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 6698246,
            "range": "± 218813",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 6672190,
            "range": "± 32560",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 4489425,
            "range": "± 5101",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 19997499,
            "range": "± 1021031",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 53036770,
            "range": "± 2814478",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 48834925,
            "range": "± 2610110",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 2682218,
            "range": "± 83712",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 9918815,
            "range": "± 476972",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 48711877,
            "range": "± 494020",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 53300899,
            "range": "± 2512178",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 49718966,
            "range": "± 60866",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 49457309,
            "range": "± 83894",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 2806080,
            "range": "± 54283",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 2852411,
            "range": "± 4781",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 49673877,
            "range": "± 133845",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 46681241,
            "range": "± 116852",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 46415966,
            "range": "± 58594",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 463049,
            "range": "± 1394",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 2851851,
            "range": "± 6366",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 50022480,
            "range": "± 340686",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 52569795,
            "range": "± 4020197",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 6517085,
            "range": "± 34564",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 15911792,
            "range": "± 21630",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 50503,
            "range": "± 240",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 52263462,
            "range": "± 4098457",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 103637,
            "range": "± 609",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 103910,
            "range": "± 338",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 58719,
            "range": "± 3161",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 53603,
            "range": "± 4122",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 6534413,
            "range": "± 26043",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 6697404,
            "range": "± 47232",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 49731303,
            "range": "± 153355",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 60312154,
            "range": "± 2191623",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 47385164,
            "range": "± 5488108",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 48217728,
            "range": "± 462913",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 51760,
            "range": "± 2827",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 840960,
            "range": "± 58739",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 12738285,
            "range": "± 47609",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 200892828,
            "range": "± 1737930",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 744527319,
            "range": "± 32158180",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1076208561,
            "range": "± 2985179",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2400200,
            "range": "± 9145",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 979,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 15067241,
            "range": "± 826963",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 4859534,
            "range": "± 156303",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 4995131,
            "range": "± 87520",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 2639189,
            "range": "± 21832",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 18269650,
            "range": "± 57709",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 5014,
            "range": "± 399",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 197024,
            "range": "± 9961",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 91453982,
            "range": "± 7723843",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 10463575,
            "range": "± 28082",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 228399374,
            "range": "± 18778779",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 1996418,
            "range": "± 90227",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 30523795,
            "range": "± 1215173",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 3856486,
            "range": "± 28571",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 47738210,
            "range": "± 485355",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 42277851,
            "range": "± 116230",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 42499738,
            "range": "± 3019250",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 229707,
            "range": "± 9730",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 15990575,
            "range": "± 69449",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 106000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5191000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 30604000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 28912000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01d2852b22508e76bf68817994ec3c75a88d2efd",
          "message": "Merge pull request #729 from matyushkin/issue-696-writer-validate-fuzz\n\nfeat(validate): writer pre-commit validation and validator fuzzing (#696)",
          "timestamp": "2026-07-19T09:06:04+08:00",
          "tree_id": "e30d2da3dcd45f94a891fcb9560a857d2a886202",
          "url": "https://github.com/matyushkin/djvu-rs/commit/01d2852b22508e76bf68817994ec3c75a88d2efd"
        },
        "date": 1784424689036,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 169971,
            "range": "± 721",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 160164,
            "range": "± 964",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 765872,
            "range": "± 24883",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 588992,
            "range": "± 5462",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1289567,
            "range": "± 9865",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2401,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10632564,
            "range": "± 112562",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3896478,
            "range": "± 41431",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2574629,
            "range": "± 35220",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 954152,
            "range": "± 3543",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 669087,
            "range": "± 3396",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 246292,
            "range": "± 2373",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9410463,
            "range": "± 35189",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 575050,
            "range": "± 11131",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2257763,
            "range": "± 60585",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3440274,
            "range": "± 26080",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 50129727,
            "range": "± 1675489",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160547,
            "range": "± 466",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24149870,
            "range": "± 736700",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 10136286,
            "range": "± 38036",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3006062,
            "range": "± 77648",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13574929,
            "range": "± 144700",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6636930,
            "range": "± 44584",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 53807405,
            "range": "± 297115",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 941314142,
            "range": "± 8520049",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19418875,
            "range": "± 32900",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 446381130,
            "range": "± 1608539",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 17736832800,
            "range": "± 51416309",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16730445,
            "range": "± 62630",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 17002640,
            "range": "± 118732",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 174154,
            "range": "± 1378",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 973193,
            "range": "± 8200",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4209423,
            "range": "± 16245",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16815162,
            "range": "± 93798",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1041638,
            "range": "± 6771",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10139364,
            "range": "± 93984",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10145578,
            "range": "± 8624",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5452711,
            "range": "± 8884",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 25841073,
            "range": "± 250687",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 89945762,
            "range": "± 3005651",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 83964814,
            "range": "± 1302470",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4121093,
            "range": "± 6605",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16144431,
            "range": "± 285198",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 83793204,
            "range": "± 253929",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 89871560,
            "range": "± 294164",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 86341902,
            "range": "± 834649",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 86993245,
            "range": "± 127314",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3481501,
            "range": "± 9533",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4368085,
            "range": "± 75133",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 83890058,
            "range": "± 149195",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80529865,
            "range": "± 73524",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 80581669,
            "range": "± 69625",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 575619,
            "range": "± 1364",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4498142,
            "range": "± 101912",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 86327646,
            "range": "± 170164",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80579799,
            "range": "± 678169",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10096353,
            "range": "± 4726",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 26485759,
            "range": "± 30680",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 83772,
            "range": "± 248",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 83439754,
            "range": "± 97124",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 171500,
            "range": "± 430",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 173410,
            "range": "± 219",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 83789,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84796,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10093390,
            "range": "± 21147",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10211367,
            "range": "± 26651",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 86370068,
            "range": "± 345161",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 88897772,
            "range": "± 64516",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80605243,
            "range": "± 275774",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 82574186,
            "range": "± 43908",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 84651,
            "range": "± 415",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1163067,
            "range": "± 35641",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 20981831,
            "range": "± 51789",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 280342968,
            "range": "± 1879333",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1166759934,
            "range": "± 3613666",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1653615984,
            "range": "± 6531218",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1934471,
            "range": "± 37025",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2273,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 20058594,
            "range": "± 371869",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6656254,
            "range": "± 440586",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 7004940,
            "range": "± 251448",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3242894,
            "range": "± 9984",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 23602366,
            "range": "± 119979",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6542,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 224729,
            "range": "± 9510",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110150103,
            "range": "± 623657",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12809443,
            "range": "± 92403",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 303166307,
            "range": "± 700037",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2595368,
            "range": "± 16991",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 33414615,
            "range": "± 787803",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 5829625,
            "range": "± 30917",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 89593728,
            "range": "± 488085",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 74446478,
            "range": "± 1040307",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 76939800,
            "range": "± 1109099",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 173851,
            "range": "± 1237",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 26764471,
            "range": "± 89862",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 165000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8212999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49382000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47759000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "49952687d9942e0023fab319c6ca2329adf8357d",
          "message": "Merge pull request #731 from matyushkin/issue-696-sanitizer-fixes\n\nfix: two 32-bit overflow bugs found by the new sanitizer CI (#696)",
          "timestamp": "2026-07-19T18:36:48+08:00",
          "tree_id": "035cf748b55b599fb61fbb3ddeead3b2c4275e97",
          "url": "https://github.com/matyushkin/djvu-rs/commit/49952687d9942e0023fab319c6ca2329adf8357d"
        },
        "date": 1784458925184,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 173488,
            "range": "± 1301",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 163702,
            "range": "± 761",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 765061,
            "range": "± 12332",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 588507,
            "range": "± 3463",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1364449,
            "range": "± 30171",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2406,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10550752,
            "range": "± 40982",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3877148,
            "range": "± 132066",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2585694,
            "range": "± 14299",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 950978,
            "range": "± 15886",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 666339,
            "range": "± 1995",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 244443,
            "range": "± 5633",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9048389,
            "range": "± 22848",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 576259,
            "range": "± 2240",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2192980,
            "range": "± 6546",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3433030,
            "range": "± 102732",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 49855541,
            "range": "± 810008",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160449,
            "range": "± 6053",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24437787,
            "range": "± 44721",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 10114870,
            "range": "± 266872",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3004231,
            "range": "± 8795",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13382979,
            "range": "± 374988",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6624845,
            "range": "± 43943",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 53660382,
            "range": "± 450609",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 931187916,
            "range": "± 1372614",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19417855,
            "range": "± 177144",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 443341960,
            "range": "± 1172809",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 17650425921,
            "range": "± 27006083",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16548313,
            "range": "± 53733",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 16929810,
            "range": "± 63668",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 172844,
            "range": "± 944",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 972747,
            "range": "± 12476",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4208665,
            "range": "± 13860",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16792136,
            "range": "± 23331",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1010557,
            "range": "± 13054",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10182976,
            "range": "± 28093",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10178679,
            "range": "± 42036",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5485663,
            "range": "± 11473",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 25806774,
            "range": "± 506203",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 89494644,
            "range": "± 360305",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 83756404,
            "range": "± 1727667",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4102393,
            "range": "± 12749",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16037353,
            "range": "± 90947",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 83674587,
            "range": "± 266495",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 89548300,
            "range": "± 125695",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 86435660,
            "range": "± 179872",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 85878325,
            "range": "± 2678423",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3477793,
            "range": "± 4509",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4348316,
            "range": "± 4450",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 83775289,
            "range": "± 166567",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80546217,
            "range": "± 25862",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 80076221,
            "range": "± 907824",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 578532,
            "range": "± 750",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4350458,
            "range": "± 6338",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 86413098,
            "range": "± 78498",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80646673,
            "range": "± 61654",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10044246,
            "range": "± 11482",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 26521195,
            "range": "± 53913",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 83610,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 83166292,
            "range": "± 309003",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 171601,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 173621,
            "range": "± 1061",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 83616,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84698,
            "range": "± 693",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10051651,
            "range": "± 11308",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10176035,
            "range": "± 32150",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 86318763,
            "range": "± 81339",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 87370631,
            "range": "± 77649",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80564086,
            "range": "± 39288",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 81864386,
            "range": "± 78143",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 84448,
            "range": "± 2363",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1161771,
            "range": "± 32832",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 21047452,
            "range": "± 30472",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 279948758,
            "range": "± 547364",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1164835665,
            "range": "± 3521413",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1649410779,
            "range": "± 1717526",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1842439,
            "range": "± 37755",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2272,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 19134936,
            "range": "± 222199",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6491340,
            "range": "± 65955",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6467976,
            "range": "± 94754",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3234674,
            "range": "± 12197",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 23581087,
            "range": "± 126372",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6592,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 223641,
            "range": "± 24462",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 109775699,
            "range": "± 398282",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12759374,
            "range": "± 40526",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 302050240,
            "range": "± 3181068",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2580026,
            "range": "± 77720",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 32812826,
            "range": "± 73461",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 5851855,
            "range": "± 8601",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 88972399,
            "range": "± 1928795",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 74099678,
            "range": "± 952911",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 76796645,
            "range": "± 338344",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 175610,
            "range": "± 2146",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 26431994,
            "range": "± 101856",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 165000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8240000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 52349000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47341000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec8ea74ff084118cf5ddafd618dbee946db51638",
          "message": "Merge pull request #732 from matyushkin/issue-696-miri-scope\n\nci(miri): scope Miri to fast container crates so it completes (#696)",
          "timestamp": "2026-07-19T20:20:54+08:00",
          "tree_id": "e71a561123a103c1b129c946dcb5b2286926b5b6",
          "url": "https://github.com/matyushkin/djvu-rs/commit/ec8ea74ff084118cf5ddafd618dbee946db51638"
        },
        "date": 1784465211679,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 166647,
            "range": "± 1893",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 164020,
            "range": "± 1267",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 806911,
            "range": "± 3809",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 595443,
            "range": "± 2648",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1373653,
            "range": "± 33958",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2407,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 11260251,
            "range": "± 182204",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3914240,
            "range": "± 15271",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2603772,
            "range": "± 47242",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 957864,
            "range": "± 6730",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 676576,
            "range": "± 4908",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 245881,
            "range": "± 1590",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9631151,
            "range": "± 87730",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 585452,
            "range": "± 3028",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2323350,
            "range": "± 82130",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3482298,
            "range": "± 20033",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 60119494,
            "range": "± 3717526",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160555,
            "range": "± 297",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24224579,
            "range": "± 76078",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 10246899,
            "range": "± 99588",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3015089,
            "range": "± 23082",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13869992,
            "range": "± 89922",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6661146,
            "range": "± 46111",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 54627736,
            "range": "± 185677",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 941781587,
            "range": "± 4384868",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19743411,
            "range": "± 69953",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 457408393,
            "range": "± 845333",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 19146841658,
            "range": "± 190125324",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 18333211,
            "range": "± 278086",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 17313154,
            "range": "± 144396",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 173050,
            "range": "± 2536",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 974701,
            "range": "± 2549",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4222887,
            "range": "± 7084",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16996784,
            "range": "± 59913",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1010907,
            "range": "± 7738",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10311851,
            "range": "± 82773",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10271807,
            "range": "± 24247",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5487568,
            "range": "± 10216",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 26600893,
            "range": "± 465857",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 90242767,
            "range": "± 314681",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84374812,
            "range": "± 238800",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4114980,
            "range": "± 21134",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16399854,
            "range": "± 62512",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84418125,
            "range": "± 333337",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 90237128,
            "range": "± 189606",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 86519078,
            "range": "± 346947",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 85823660,
            "range": "± 139393",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3564560,
            "range": "± 14966",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4396654,
            "range": "± 13865",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84370444,
            "range": "± 404307",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80682951,
            "range": "± 72902",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 80099629,
            "range": "± 184675",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 578718,
            "range": "± 3380",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4396840,
            "range": "± 16310",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 86333024,
            "range": "± 72238",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80660952,
            "range": "± 327620",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10060973,
            "range": "± 775404",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 26559178,
            "range": "± 71408",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 83712,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 83464737,
            "range": "± 61054",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 171534,
            "range": "± 143",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 173392,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 83570,
            "range": "± 147",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84590,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10065110,
            "range": "± 8699",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10284327,
            "range": "± 19922",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 86350094,
            "range": "± 56820",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 87775751,
            "range": "± 65392",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80613083,
            "range": "± 340325",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 82050321,
            "range": "± 92550",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 84457,
            "range": "± 224",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1165231,
            "range": "± 15034",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 21251285,
            "range": "± 105568",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 281900733,
            "range": "± 458270",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1172554208,
            "range": "± 5378624",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1662338682,
            "range": "± 792062",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2091323,
            "range": "± 18641",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2272,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 20907329,
            "range": "± 187456",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 8437753,
            "range": "± 130165",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 8067800,
            "range": "± 161971",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3260047,
            "range": "± 19064",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 24218448,
            "range": "± 827545",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6551,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 226336,
            "range": "± 11835",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110539885,
            "range": "± 362210",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12847470,
            "range": "± 295590",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 305293427,
            "range": "± 1770210",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2613509,
            "range": "± 9720",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 34532238,
            "range": "± 250324",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 5847341,
            "range": "± 257988",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 89439411,
            "range": "± 337261",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 74256209,
            "range": "± 218760",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 77039362,
            "range": "± 1100211",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 164217,
            "range": "± 643",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 26747956,
            "range": "± 113823",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8242000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49585000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47555000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee6dc02f3f0839a9178a1ce2c88ee1a3b9d10341",
          "message": "Merge pull request #733 from matyushkin/issue-696-render-recovery\n\nfeat(render): structured recovery report from permissive renders (#696)",
          "timestamp": "2026-07-19T22:21:27+08:00",
          "tree_id": "8c3a81290840b791b79b82c3c340c851e709c824",
          "url": "https://github.com/matyushkin/djvu-rs/commit/ee6dc02f3f0839a9178a1ce2c88ee1a3b9d10341"
        },
        "date": 1784472458259,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 127506,
            "range": "± 1571",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 169714,
            "range": "± 814",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 826192,
            "range": "± 4589",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 402800,
            "range": "± 12844",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1205891,
            "range": "± 62122",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2370,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 11369501,
            "range": "± 350154",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 4124168,
            "range": "± 128002",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2692969,
            "range": "± 60954",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 998730,
            "range": "± 14845",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 668989,
            "range": "± 1695",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 257078,
            "range": "± 2790",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9965638,
            "range": "± 115408",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 609926,
            "range": "± 8355",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2402703,
            "range": "± 97399",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3540305,
            "range": "± 14049",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 72305015,
            "range": "± 3729577",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 150220,
            "range": "± 4351",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24239016,
            "range": "± 343343",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 9481921,
            "range": "± 47692",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3207619,
            "range": "± 9691",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 12653900,
            "range": "± 103372",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6998900,
            "range": "± 198202",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 56241819,
            "range": "± 148708",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 970658579,
            "range": "± 1092081",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19736264,
            "range": "± 134383",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 413491015,
            "range": "± 1225247",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 18507862708,
            "range": "± 27748507",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 17064367,
            "range": "± 199820",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 18838291,
            "range": "± 93549",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 186668,
            "range": "± 1051",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 1066016,
            "range": "± 15111",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4624381,
            "range": "± 9432",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 18549398,
            "range": "± 502665",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1090449,
            "range": "± 5359",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10951762,
            "range": "± 184098",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10961787,
            "range": "± 28973",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 6030097,
            "range": "± 16003",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 28740911,
            "range": "± 203763",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 97682548,
            "range": "± 1384077",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 91696858,
            "range": "± 350086",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4458922,
            "range": "± 49617",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 17543661,
            "range": "± 392926",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 91907827,
            "range": "± 1994308",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 97791028,
            "range": "± 105528",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 94536049,
            "range": "± 1155824",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 92801872,
            "range": "± 94527",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3783601,
            "range": "± 9317",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4797150,
            "range": "± 10916",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 91875672,
            "range": "± 108290",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 88391240,
            "range": "± 67296",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 86940574,
            "range": "± 1620432",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 406239,
            "range": "± 8162",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4747153,
            "range": "± 6439",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 94421399,
            "range": "± 173755",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 88500037,
            "range": "± 163911",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10865041,
            "range": "± 19107",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 28680595,
            "range": "± 30499",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 90161,
            "range": "± 211",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 91504508,
            "range": "± 51620",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 185873,
            "range": "± 229",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 187867,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 90272,
            "range": "± 1451",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 90883,
            "range": "± 2038",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10869817,
            "range": "± 12861",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 11134990,
            "range": "± 58991",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 94376287,
            "range": "± 78373",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 95102269,
            "range": "± 88810",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 88494478,
            "range": "± 52155",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 88661770,
            "range": "± 153482",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 91221,
            "range": "± 306",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1279941,
            "range": "± 26258",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 22773336,
            "range": "± 67006",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 310035631,
            "range": "± 246209",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1258558438,
            "range": "± 4518455",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1744828582,
            "range": "± 4358425",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2458717,
            "range": "± 21654",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2206,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 17491070,
            "range": "± 112730",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6824401,
            "range": "± 124086",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6857154,
            "range": "± 64041",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3587494,
            "range": "± 21074",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 26265236,
            "range": "± 207208",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 7015,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 153730,
            "range": "± 6295",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 121582841,
            "range": "± 1502708",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 13951711,
            "range": "± 75952",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 329667978,
            "range": "± 2609141",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2792069,
            "range": "± 5940",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 36851010,
            "range": "± 228263",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6296345,
            "range": "± 184457",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 91034646,
            "range": "± 210763",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 77551817,
            "range": "± 187196",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 79337050,
            "range": "± 884870",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 145937,
            "range": "± 461",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 28815053,
            "range": "± 101538",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 161000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8797000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 54063000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51819000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8cfdff145f3139b09f208843aea3b8f4a4c89de9",
          "message": "Merge pull request #735 from matyushkin/issue-696-resource-limits\n\nfeat(validate): resource estimates and --limits before expensive work (#696)",
          "timestamp": "2026-07-25T00:34:19+08:00",
          "tree_id": "bb8ec53fc21ed033c71f22fbdac80c11c448a386",
          "url": "https://github.com/matyushkin/djvu-rs/commit/8cfdff145f3139b09f208843aea3b8f4a4c89de9"
        },
        "date": 1784912280625,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 72,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 99784,
            "range": "± 1853",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 132016,
            "range": "± 321",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 643982,
            "range": "± 9891",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 388149,
            "range": "± 6767",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 990970,
            "range": "± 5725",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 1851,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 8236245,
            "range": "± 13325",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3315543,
            "range": "± 5543",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2259651,
            "range": "± 3578",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 836796,
            "range": "± 1467",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 519496,
            "range": "± 1374",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 199264,
            "range": "± 504",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 7507970,
            "range": "± 10254",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 473131,
            "range": "± 578",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 1820416,
            "range": "± 4927",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 2735412,
            "range": "± 37096",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 39290945,
            "range": "± 1119685",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 116343,
            "range": "± 1065",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 18719846,
            "range": "± 51122",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 8380485,
            "range": "± 200491",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2475199,
            "range": "± 3246",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 9955487,
            "range": "± 44026",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 5447064,
            "range": "± 6574",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 43863360,
            "range": "± 633016",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 757035848,
            "range": "± 735755",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 15924001,
            "range": "± 7077",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 361122784,
            "range": "± 391461",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 14276127526,
            "range": "± 12548456",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 12970541,
            "range": "± 49933",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 14212874,
            "range": "± 27660",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 146257,
            "range": "± 424",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 827370,
            "range": "± 1136",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 3583064,
            "range": "± 5263",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 14315772,
            "range": "± 18075",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 851813,
            "range": "± 1173",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 8440257,
            "range": "± 16719",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 8424380,
            "range": "± 151510",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 4686565,
            "range": "± 6464",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 21654334,
            "range": "± 32831",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 74381052,
            "range": "± 90937",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 69863821,
            "range": "± 76221",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 3422782,
            "range": "± 51591",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 13753075,
            "range": "± 20033",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 69864946,
            "range": "± 62750",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 74374138,
            "range": "± 115779",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 72908936,
            "range": "± 44006",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 72014047,
            "range": "± 89118",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 2939193,
            "range": "± 62194",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 3656729,
            "range": "± 1883",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 69886453,
            "range": "± 105891",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 68442191,
            "range": "± 41840",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 67647503,
            "range": "± 804881",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 341270,
            "range": "± 6334",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 3656894,
            "range": "± 5398",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 72967753,
            "range": "± 104037",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 68435053,
            "range": "± 55599",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 8365069,
            "range": "± 11281",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 22533475,
            "range": "± 37455",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 69959,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 70685491,
            "range": "± 92011",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 144074,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 146351,
            "range": "± 195",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 69918,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 70763,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 8376233,
            "range": "± 15476",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 8512073,
            "range": "± 5383",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 72945873,
            "range": "± 60716",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 73472872,
            "range": "± 24206",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 68369468,
            "range": "± 51987",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 68823356,
            "range": "± 52268",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 70490,
            "range": "± 947",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1037342,
            "range": "± 11410",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 18064438,
            "range": "± 13929",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 247818811,
            "range": "± 185575",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 971742539,
            "range": "± 1399555",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1346662691,
            "range": "± 1478737",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1624378,
            "range": "± 20178",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 1714,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 13512494,
            "range": "± 34859",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 5136161,
            "range": "± 37669",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 5000803,
            "range": "± 15870",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 2742601,
            "range": "± 5112",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 19828593,
            "range": "± 43580",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 5497,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 117341,
            "range": "± 16956",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 93788259,
            "range": "± 366128",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 10736443,
            "range": "± 19758",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 251115229,
            "range": "± 249391",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2149674,
            "range": "± 2885",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 26907757,
            "range": "± 54559",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 4906555,
            "range": "± 13470",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 70430624,
            "range": "± 1114720",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 60177979,
            "range": "± 132452",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 61561161,
            "range": "± 154862",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 130737,
            "range": "± 404",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 22118293,
            "range": "± 66846",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 124000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6801000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 41441000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 39960000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5f76a228c2362fedacbff99f8db361a34fa303f",
          "message": "Merge pull request #736 from matyushkin/issue-694-encoder-ingestion\n\nExpand PNG encoder ingestion with explicit policy (#694)",
          "timestamp": "2026-07-25T02:33:59+08:00",
          "tree_id": "cff2bdf195e177f46e7456669ed06c26917f14be",
          "url": "https://github.com/matyushkin/djvu-rs/commit/b5f76a228c2362fedacbff99f8db361a34fa303f"
        },
        "date": 1784919577615,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 169388,
            "range": "± 12430",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 162598,
            "range": "± 1718",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 779219,
            "range": "± 1959",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 586726,
            "range": "± 23806",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1311093,
            "range": "± 12147",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2371,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10475039,
            "range": "± 54646",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3858280,
            "range": "± 15055",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2579564,
            "range": "± 13093",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 945121,
            "range": "± 7713",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 661680,
            "range": "± 8198",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 244322,
            "range": "± 1444",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9275559,
            "range": "± 83938",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 572612,
            "range": "± 1062",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2305847,
            "range": "± 19039",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3410097,
            "range": "± 35669",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 49116066,
            "range": "± 613490",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160605,
            "range": "± 694",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24144386,
            "range": "± 66086",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 8551910,
            "range": "± 71971",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3000071,
            "range": "± 14505",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13320885,
            "range": "± 489640",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6489114,
            "range": "± 27354",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 52281585,
            "range": "± 420073",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 926755113,
            "range": "± 1533801",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 18361453,
            "range": "± 38196",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 378186285,
            "range": "± 405927",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 16990901312,
            "range": "± 39436184",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16472218,
            "range": "± 122849",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 16974216,
            "range": "± 36193",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 186048,
            "range": "± 561",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 973658,
            "range": "± 2632",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4215819,
            "range": "± 31158",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16815420,
            "range": "± 34012",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1005027,
            "range": "± 9695",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10707152,
            "range": "± 14891",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10702577,
            "range": "± 6624",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5458817,
            "range": "± 8531",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 26442867,
            "range": "± 378566",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 89887909,
            "range": "± 1409060",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84171459,
            "range": "± 349002",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4351858,
            "range": "± 89333",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 17168610,
            "range": "± 99281",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84357102,
            "range": "± 146252",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 90244593,
            "range": "± 435443",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 86622522,
            "range": "± 2699621",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 86689191,
            "range": "± 554260",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3466892,
            "range": "± 81176",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4335698,
            "range": "± 12049",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 83805636,
            "range": "± 196419",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80859558,
            "range": "± 496875",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 82078790,
            "range": "± 2404095",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 576104,
            "range": "± 4790",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4339004,
            "range": "± 131118",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 86613998,
            "range": "± 104917",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80772789,
            "range": "± 183261",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10618077,
            "range": "± 6804",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 27228015,
            "range": "± 49312",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 90095,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 83557808,
            "range": "± 82460",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 184874,
            "range": "± 274",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 173077,
            "range": "± 309",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 90086,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84468,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10643548,
            "range": "± 27780",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10463174,
            "range": "± 45324",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 86558239,
            "range": "± 103285",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 87841678,
            "range": "± 41920",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80808864,
            "range": "± 46714",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 83528946,
            "range": "± 71691",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 90739,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1167817,
            "range": "± 14312",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 21841342,
            "range": "± 123488",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 281104750,
            "range": "± 291860",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1182481144,
            "range": "± 1530492",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1698686936,
            "range": "± 1388772",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2058185,
            "range": "± 40328",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2088,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 20498558,
            "range": "± 164106",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 7318400,
            "range": "± 373702",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6820542,
            "range": "± 156322",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3279271,
            "range": "± 10670",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 24408704,
            "range": "± 360026",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6550,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 225710,
            "range": "± 11929",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 111568882,
            "range": "± 564916",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12821469,
            "range": "± 59788",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 295967471,
            "range": "± 1805335",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2609526,
            "range": "± 14689",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 34032249,
            "range": "± 810518",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6007064,
            "range": "± 40741",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 84148405,
            "range": "± 369498",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 72121607,
            "range": "± 1589185",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 73746745,
            "range": "± 1238051",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 176330,
            "range": "± 854",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 27330954,
            "range": "± 414734",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8234999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49378000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47418000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc6162738ad7a19aa43b1452e4da3c1daf270765",
          "message": "Merge pull request #740 from matyushkin/issue-695-resource-limits\n\nfeat(limits): configurable ResourceLimits for parse/render (#695)",
          "timestamp": "2026-07-25T04:11:51+08:00",
          "tree_id": "059d966c1459642c085917cf37c35f0081c004c7",
          "url": "https://github.com/matyushkin/djvu-rs/commit/fc6162738ad7a19aa43b1452e4da3c1daf270765"
        },
        "date": 1784925465776,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 166679,
            "range": "± 916",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 160435,
            "range": "± 1235",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 765657,
            "range": "± 2481",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 585313,
            "range": "± 2776",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1405840,
            "range": "± 19493",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2356,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10949283,
            "range": "± 204363",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3905846,
            "range": "± 33764",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2601447,
            "range": "± 47680",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 950274,
            "range": "± 3922",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 668241,
            "range": "± 2451",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 244625,
            "range": "± 1150",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9461847,
            "range": "± 123943",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 575140,
            "range": "± 3280",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2425851,
            "range": "± 63436",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3458847,
            "range": "± 41727",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 55352636,
            "range": "± 4304199",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160420,
            "range": "± 808",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24227960,
            "range": "± 65968",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 9893915,
            "range": "± 72270",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2992035,
            "range": "± 6243",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13838362,
            "range": "± 139468",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6761597,
            "range": "± 85208",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 55160797,
            "range": "± 297736",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 942993584,
            "range": "± 1826860",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19687939,
            "range": "± 18043",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 441320830,
            "range": "± 684252",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 18130347092,
            "range": "± 23138100",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16996875,
            "range": "± 465685",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 17212006,
            "range": "± 110911",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 178680,
            "range": "± 784",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 973912,
            "range": "± 2792",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4220842,
            "range": "± 8824",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16896579,
            "range": "± 87362",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1009972,
            "range": "± 11391",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10465689,
            "range": "± 78783",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10518863,
            "range": "± 26493",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5465035,
            "range": "± 12590",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 26918015,
            "range": "± 405403",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 90242211,
            "range": "± 368701",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84578698,
            "range": "± 307665",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4225579,
            "range": "± 20426",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16737085,
            "range": "± 100529",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84430602,
            "range": "± 359130",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 90328357,
            "range": "± 174291",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 86599767,
            "range": "± 215064",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 85719337,
            "range": "± 143052",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3469798,
            "range": "± 5813",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4476628,
            "range": "± 13048",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84461568,
            "range": "± 177612",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80731934,
            "range": "± 60177",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 80020907,
            "range": "± 65623",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 577187,
            "range": "± 1215",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4507805,
            "range": "± 13062",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 86585929,
            "range": "± 67612",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80747443,
            "range": "± 37018",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10366605,
            "range": "± 9826",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 27078145,
            "range": "± 32154",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 86598,
            "range": "± 263",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 83975087,
            "range": "± 323251",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 178402,
            "range": "± 404",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 173576,
            "range": "± 169",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 86613,
            "range": "± 297",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84668,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10335556,
            "range": "± 8587",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10442052,
            "range": "± 41405",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 86644669,
            "range": "± 94063",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 87887679,
            "range": "± 75964",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80703869,
            "range": "± 354324",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 82081610,
            "range": "± 49312",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 87094,
            "range": "± 250",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1221767,
            "range": "± 8893",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 21657446,
            "range": "± 47264",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 291154246,
            "range": "± 675551",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1181104517,
            "range": "± 1758893",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1693387703,
            "range": "± 1631682",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2120896,
            "range": "± 66114",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 2096,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 20994497,
            "range": "± 525875",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 7313338,
            "range": "± 380327",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 7212333,
            "range": "± 367067",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3286763,
            "range": "± 22522",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 24602776,
            "range": "± 210897",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6564,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 225097,
            "range": "± 14050",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 111218427,
            "range": "± 263096",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12916674,
            "range": "± 37226",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 295875550,
            "range": "± 834311",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2596300,
            "range": "± 11423",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 34325319,
            "range": "± 436504",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6023524,
            "range": "± 47270",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 89300641,
            "range": "± 358222",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 74725150,
            "range": "± 146946",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 77425497,
            "range": "± 148177",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 178433,
            "range": "± 3310",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 26694736,
            "range": "± 107504",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8254000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49660000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47769000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e9c4d377c96ce8ecd68302d3b52d0a2898d63e63",
          "message": "fix(deps): require tract-onnx >=0.22.2 (RUSTSEC-2026-0217) (#743)\n\nRUSTSEC-2026-0217 reports an integer overflow in the tract-nnef NNEF\ntensor parser (out-of-bounds read on model load) affecting tract-nnef\n0.21.10 in the freshly resolved dependency tree, failing the required\nDependencies (deny + audit) check on every PR.\n\nThe patched 0.21.x line (>=0.21.16) is unusable: tract-linalg 0.21.17\npins time <0.3.42, and all such time versions carry RUSTSEC-2026-0009\n(stack-exhaustion DoS, fixed in 0.3.47). The 0.23.x line requires\nRust 1.91, above our MSRV 1.88. The 0.22.x line (MSRV 1.85) fixes the\ntract advisory as of 0.22.2 and leaves time unpinned, so a fresh\nresolve picks a patched time.\n\ncargo audit on a from-scratch lockfile: 0 vulnerabilities.\ncargo build --features ocr-onnx passes against tract-onnx 0.22.3.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-11T16:19:53+05:00",
          "tree_id": "34235a0ed12b6b25d48fcf905634eb0694ed48ec",
          "url": "https://github.com/matyushkin/djvu-rs/commit/e9c4d377c96ce8ecd68302d3b52d0a2898d63e63"
        },
        "date": 1786448726878,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 168290,
            "range": "± 1376",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 162413,
            "range": "± 2350",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 769801,
            "range": "± 15896",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 587380,
            "range": "± 5819",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1392892,
            "range": "± 24012",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2390,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10747226,
            "range": "± 56995",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3841682,
            "range": "± 7176",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2547776,
            "range": "± 74059",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 942040,
            "range": "± 2570",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 662666,
            "range": "± 1384",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 243707,
            "range": "± 2420",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 8861311,
            "range": "± 21586",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 570723,
            "range": "± 1009",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2166455,
            "range": "± 5327",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3439751,
            "range": "± 8814",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 48936586,
            "range": "± 449076",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 160836,
            "range": "± 2099",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24155681,
            "range": "± 30934",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 8494474,
            "range": "± 43671",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2989761,
            "range": "± 5979",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13317391,
            "range": "± 32072",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6396555,
            "range": "± 29694",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 51645601,
            "range": "± 360384",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 920344991,
            "range": "± 1097784",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 18186629,
            "range": "± 26305",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 375439480,
            "range": "± 1264163",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 16410426880,
            "range": "± 36834449",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16697877,
            "range": "± 185944",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 16965041,
            "range": "± 222629",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 178397,
            "range": "± 572",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 974438,
            "range": "± 2272",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 4218495,
            "range": "± 6455",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 16837875,
            "range": "± 27612",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1042177,
            "range": "± 18139",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10422583,
            "range": "± 88128",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10421272,
            "range": "± 6469",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5477245,
            "range": "± 12723",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 25879585,
            "range": "± 160036",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 89821234,
            "range": "± 208048",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 84107431,
            "range": "± 479506",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4213096,
            "range": "± 13132",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16538867,
            "range": "± 34398",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 84093715,
            "range": "± 245543",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 89854791,
            "range": "± 151315",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 86634621,
            "range": "± 1599258",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 86738103,
            "range": "± 49436",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3471946,
            "range": "± 3751",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4347066,
            "range": "± 4060",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 84200324,
            "range": "± 208943",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 80825330,
            "range": "± 91799",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 81940376,
            "range": "± 63644",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 575830,
            "range": "± 799",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4353855,
            "range": "± 22035",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 86593910,
            "range": "± 60530",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 80801286,
            "range": "± 71652",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10313950,
            "range": "± 8153",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 27183000,
            "range": "± 14414",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 86361,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 83754958,
            "range": "± 67985",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 177139,
            "range": "± 492",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 173305,
            "range": "± 143",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 86362,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 84498,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10311313,
            "range": "± 7672",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10379449,
            "range": "± 4506",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 86594131,
            "range": "± 39242",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 88333558,
            "range": "± 74414",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 80812867,
            "range": "± 966192",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 83507489,
            "range": "± 50469",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 87015,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1215885,
            "range": "± 12824",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 22386787,
            "range": "± 75480",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 291312931,
            "range": "± 463721",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1167060975,
            "range": "± 10905135",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1652488750,
            "range": "± 1955566",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2040738,
            "range": "± 30835",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 1989,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 20008453,
            "range": "± 282383",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 7249095,
            "range": "± 110846",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6604596,
            "range": "± 106458",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3245121,
            "range": "± 7805",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 23689645,
            "range": "± 73037",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6656,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 226210,
            "range": "± 9198",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110922624,
            "range": "± 577818",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12952397,
            "range": "± 33411",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 295008179,
            "range": "± 2591899",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2631872,
            "range": "± 35443",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 32631321,
            "range": "± 142079",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6179913,
            "range": "± 23594",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 84624426,
            "range": "± 344149",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 71672065,
            "range": "± 210581",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 73735250,
            "range": "± 403335",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 178126,
            "range": "± 1771",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 28465038,
            "range": "± 125497",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8173999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49610000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47595000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "73e1197530209afcf14f989f8624cf32609bc8e8",
          "message": "feat(ingest): expand TIFF encoder ingestion slice 2 (#694) (#742)\n\nDecode 16-bit gray/RGB/RGBA/CMYK TIFF through the IngestPolicy\ndown-conversion, convert CMYK via a documented profile-free transform,\nand add a raw strip reader for the layouts tiff 0.9 mishandles:\nbilevel, 2/4-bit gray, and palette images (uncompressed strips).\nMultipage TIFFs decode page-per-IFD; the CLI maps them to a\nmulti-page bundle under the same rules as directory input.\nUnsupported layouts (CCITT G4, tiled/planar bilevel, FillOrder 2)\nget targeted errors. Documents the matrix in encoder-ingestion.md.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-11T16:59:11+05:00",
          "tree_id": "4dcc16ec809c2c099986f1cc5079859905736d75",
          "url": "https://github.com/matyushkin/djvu-rs/commit/73e1197530209afcf14f989f8624cf32609bc8e8"
        },
        "date": 1786450953562,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 119000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6192000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 37889000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 36511000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2cb629f9fdc6eb7dcdd3637bfe425c9499cff2ea",
          "message": "feat(render): tile-first rendering API slice 1 (#691) (#744)\n\nAdd djvu_tile module: TileLayout/TileRect/TileError plus render_tile and\nrender_tile_cached. Tiles live in display space (post-rotation); the\nlayout pulls each tile back to the region renderer's pre-rotation\nRenderRect for all four combined rotations. Assembly of all tiles is\nbyte-identical to render_pixmap; tile pixels are order-independent,\ncached or not. Lanczos3 and aa are rejected up front (post-passes that\ncannot be tiled byte-identically yet). Contract: docs/tile-rendering.md.\n\nFix a renderer divergence the parity tests exposed: render_region and\nrender_region_tiled always composited against the full-resolution JB2\nmask, while render_into/render_rows switch to the 1/4-resolution mask at\nbackground subsample >= 4. Both region entry points now take the same\nresolve_sub4_mask decision (regression test\nrender_region_matches_full_render_crop_at_sub4).\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-11T19:09:22+05:00",
          "tree_id": "11e93a4149e9624c1a1195ee9e26362fd2b37b56",
          "url": "https://github.com/matyushkin/djvu-rs/commit/2cb629f9fdc6eb7dcdd3637bfe425c9499cff2ea"
        },
        "date": 1786458899771,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 142000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7221000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45184000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 43127000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe7914f466ab08e9420a50e29fe1fc3e94e86d26",
          "message": "feat(render): tile cache budget, invalidation, prefetch (#691 slice 2) (#746)\n\nPublic cache control at tile granularity in djvu_tile:\ntile_cache_usage (bytes/budget/internal-tile count),\nset_tile_cache_budget (per-page override, 0 disables caching, evicts\ndown immediately, survives downgrade), clear_tile_cache, and\ninvalidate_tile_region — a display-space rect pulled back through the\ncombined rotation and mapped proportionally (rounding outward) into\nevery cached render size. With the parallel feature, prefetch_tiles\nschedules a bounded (Chebyshev radius, grid-clipped) background warm of\nthe same cache render_tile_cached reads.\n\nInternally TileCacheState grows an Option<usize> budget override and a\nshared evict_to_budget helper; PageLayers::downgrade now preserves the\noverride (configuration, not cached data). Cache state never changes\nrendered bytes — only latency; determinism tests cover budget shrink,\nbudget 0, cross-scale and cross-rotation invalidation, and prefetch.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-11T19:39:38+05:00",
          "tree_id": "65a7a6acfd8389f51134f7b77ee0150af0ce519d",
          "url": "https://github.com/matyushkin/djvu-rs/commit/fe7914f466ab08e9420a50e29fe1fc3e94e86d26"
        },
        "date": 1786460715914,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 165000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8199999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49245000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47535000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1534ba766391ded66d999595f4949be307cd54e3",
          "message": "feat(tile): progressive quality steps and cooperative cancellation (#691 slice 3a) (#747)\n\nAdd render_tile_with(page, opts, tile_size, col, row, &TileRenderControls):\n- quality_step: Some(k) composites the tile from BG44 chunks 0..=k only,\n  byte-identical to the matching crop of render_progressive_step frame k\n  under every rotation; monotonic never-regress ladder by construction.\n  Partial-quality pixels never enter the composited-tile cache.\n- TileCancelToken: shared one-way flag with checkpoints between units of\n  work (per tile, per internal cache tile, between decode and composite);\n  cancelled calls return TileError::Cancelled and never corrupt caches.\n- prefetch_tiles_cancellable bounds how much of the prefetch schedule runs.\n\nInternally, render_region_tiled gains a cancellable variant returning\nOk(None) on cancellation, and a new render_region_progressive mirrors\nrender_progressive's compositing (full-resolution mask, no\nresolve_sub4_mask) so crop parity holds by construction.\n\nAlso fixes a pre-existing determinism bug: the #607 warm-mask fast path in\ndecode_layers returned a maskless layer set to progressive renders, so a\nprior full render at strong downscale silently dropped the text layer from\nlater progressive frames (colorbook/history/carte fixtures). The fast path\nis now gated to full-background decodes; regression test\nrender_progressive_ignores_mask_sub4_warmth.\n\nContract: docs/tile-rendering.md, slice 3 section.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-11T23:44:59+05:00",
          "tree_id": "b7025013707179e7079c77a4e2e099b91f7cafba",
          "url": "https://github.com/matyushkin/djvu-rs/commit/1534ba766391ded66d999595f4949be307cd54e3"
        },
        "date": 1786475452834,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 161000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8693000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53799000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51339000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b131064e544cf3a7b5a59c07482a38a525457ef",
          "message": "feat(ocr): model manifest with SHA-256 verification + DBNet detection (#693) (#749)\n\nSlice 2 of the neural OCR pipeline:\n\n- docs/ocr-model-manifest.toml: pinned PP-OCRv4 mobile det/rec artifacts\n  (commit-pinned URL, size, SHA-256, opset, SPDX license); embedded at\n  compile time as the single source of truth\n- ocr_onnx::manifest: manifest parser + mandatory size/SHA-256\n  verification; unverified weights are never loaded (typed hard errors)\n- ocr_onnx::preprocess: deterministic detector preprocessing — input size\n  from the page's actual extent (long side <= 960, sides rounded to x32),\n  fixed-point 16.16 bilinear resize, ImageNet mean/std CHW tensor\n- ocr_onnx::detect: DBNet text detection with a shape-keyed LRU of tract\n  plans; pure prob-map postprocessing (binarize, 4-connected components,\n  score/size filters, unclip, page-coordinate mapping) unit-tested on\n  synthetic maps; real-model tests skip silently without weights\n- scripts/fetch_ocr_models.sh: explicit, verifying fetch (weights are\n  never committed and never downloaded implicitly); models/ gitignored\n  and excluded from the published crate\n- CI: main-only non-required \"OCR (onnx models)\" job fetches pinned\n  weights (cached by manifest hash) and runs the ocr_onnx test tree\n- sha2 added to the ocr-onnx feature and to the feature-hygiene\n  forbidden list; README/feature-matrix/design-doc updated\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-11T23:45:06+05:00",
          "tree_id": "481b32e58e63386aa528c0e79cae2f2e7b4706a1",
          "url": "https://github.com/matyushkin/djvu-rs/commit/2b131064e544cf3a7b5a59c07482a38a525457ef"
        },
        "date": 1786476943424,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8228000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49554000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47498000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f934f11cd8494e728df256968e0c54f92e51600",
          "message": "feat(tile): progressive tile quality, cancellation, async+wasm surfaces (#748)\n\nAsync (feature \"async\"):\n- render_tile_async runs render_tile_with inside spawn_blocking; every\n  byte guarantee of the sync entry point carries over unchanged, and a\n  TileCancelToken clone cancels from any task.\n- render_tile_progressive_stream is the tile-granular counterpart of\n  render_progressive_stream: one frame per quality step, coarsest first,\n  each byte-identical to the matching crop of the full-page progressive\n  frame. On cancellation the stream yields one Cancelled error and ends.\n- New AsyncTileError mirrors AsyncRenderError (Tile + Join).\n\nWASM (feature \"wasm\"):\n- WasmPage::tile_cols/tile_rows expose the display-space grid;\n  render_tile (full quality, composited-tile cache, returns WasmPixmap\n  with the clipped tile dimensions), render_tile_progressive (quality\n  step chunk_n, never cached), render_tile_into_pixmap (#611\n  buffer-reuse pattern). Cancellation tokens are not exposed: wasm\n  renders are synchronous calls JS cannot interrupt mid-call.\n\nBoth surfaces are thin adapters over render_tile_with — no rendering\nlogic of their own. Contract: docs/tile-rendering.md, slice 3b section.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-12T00:42:27+05:00",
          "tree_id": "829a049599ff01032cedc950b870de4c9496197f",
          "url": "https://github.com/matyushkin/djvu-rs/commit/2f934f11cd8494e728df256968e0c54f92e51600"
        },
        "date": 1786478871959,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 160000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8682000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 52836000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51259000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd6e1e644ef58cba05d2b8b2ce1c3f1ac6b7024c",
          "message": "feat(ocr): NeuralOcrBackend pipeline wired to CLI as --backend onnx (#751)\n\n* feat(ocr): Cyrillic CTC line recognition with pinned dictionary (#693)\n\nSlice 3a of the neural OCR pipeline — the recognition core:\n\n- manifest: add the official PaddlePaddle Cyrillic PP-OCRv5 mobile\n  recognizer (ONNX, opset 7, Apache-2.0) plus its companion inference.yml\n  pinned as a sibling artifact from the same upstream commit; the yml\n  embeds the CTC character dictionary (850 chars). Non-ONNX artifacts\n  use opset = 0; the manifest test now checks per-kind opsets and that\n  model and dictionary share one pinned commit\n- ocr_onnx::recognize: Vocabulary (dict parsed from the verified config;\n  class 0 = CTC blank, last class = appended space), pure greedy CTC\n  decoder with mean-confidence, line-crop preprocessing (height 48,\n  aspect-preserving fixed-point bilinear resize, width buckets of 32\n  capped at 3200, BGR, (v/255-0.5)/0.5, zero padding), TextRecognizer\n  with an LRU of tract plans keyed by padded width; a class-count\n  mismatch between model and dictionary is a hard error\n- 10 new unit tests run without weights; 2 model-gated tests verify the\n  real pinned dict/model agree (852 classes) and blank lines decode to\n  empty, and exercise plan-cache reuse; they skip silently when weights\n  are absent (the ocr-onnx CI job fetches them)\n\nSpike (local): tract-onnx 0.22.3 runs the model, output [1, W/8, 852].\nTextLayer assembly, word split, and CLI wiring follow in slice 3b.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs\n\n* feat(ocr): neural OCR pipeline backend + CLI --backend onnx (#693)\n\nSlice 3b: assemble DBNet detection and Cyrillic CTC recognition into a\nCLI-live OCR backend.\n\n- ocr_onnx::pipeline::NeuralOcrBackend: detect -> recognize per line ->\n  TextLayer; engines behind one Mutex (plan caches need &mut, the trait\n  takes &self); always emits the guaranteed page-level zone.\n- assemble_text_layer / word_zones pure helpers: blank lines dropped,\n  detector order kept, proportional word-split heuristic (>= 1 px, full\n  line height).\n- CLI: --backend onnx now builds NeuralOcrBackend from the pinned\n  manifest; --model is rejected for this backend (it would bypass\n  SHA-256 verification); un-featured builds get a clear enable hint.\n- Docs: README (backend now CLI-live), seam decision update, design-doc\n  slice 3 marked done, OcrBackend granularity note.\n\nVerified end-to-end: tests/fixtures/big-scanned-page.djvu -> 627 chars\nembedded and re-extracted via `djvu text`. 10 new unit tests (8 pure,\n2 model-gated).\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-12T00:57:49+05:00",
          "tree_id": "5216d73491b5804bc2a5d47ffc2cccabe00239c7",
          "url": "https://github.com/matyushkin/djvu-rs/commit/bd6e1e644ef58cba05d2b8b2ce1c3f1ac6b7024c"
        },
        "date": 1786480191938,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 106000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5211000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 31206000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 29204000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "667003e2c53e7eab07392bbfc412d77ed26975dc",
          "message": "feat(ocr): synthetic metrics corpus with CER/WER/IoU baseline (#752)\n\n* feat(ocr): synthetic metrics corpus with CER/WER/IoU baseline (#693)\n\nSlice 4: deterministic quality gate for the pinned neural OCR models.\n\n- Manifest: pin PT Sans regular (google/fonts, OFL-1.1) as the corpus\n  font — fetched and SHA-256-verified like every other artifact; the\n  fetch script handles it unchanged.\n- ocr_onnx::metrics: pure CER / WER / rect IoU / greedy mean line IoU\n  with unit tests; no new runtime dependencies.\n- ocr_onnx::corpus (test-only, ab_glyph as dev-dependency): renders\n  Cyrillic and Latin+digits pages from versioned layout parameters with\n  ink-tight ground-truth line boxes; determinism test plus a model-gated\n  baseline test (skips when artifacts are absent).\n- Recorded baseline in docs/ocr-model-metrics.md: CER = 0.0 and\n  WER = 0.0 on both samples; line IoU 0.937 (Cyrillic) / 0.827 (Latin).\n  Thresholds gate at 0.05 / 0.10 / 0.80-0.70 with margins.\n- Design doc slice 4 marked done; README points at the baseline.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs\n\n* chore(deny): ignore RUSTSEC-2026-0192 (ttf-parser unmaintained, dev-only via ab_glyph)\n\nThe metrics corpus rasterizer (ab_glyph, dev-dependency) pulls\nowned_ttf_parser -> ttf-parser, now flagged unmaintained. Not a\nvulnerability and never part of the shipped library; revisit when\nab_glyph migrates (skrifa is the suggested successor).\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-12T01:57:37+05:00",
          "tree_id": "b396d14cd7e3942c85986940ff67decd97c412c4",
          "url": "https://github.com/matyushkin/djvu-rs/commit/667003e2c53e7eab07392bbfc412d77ed26975dc"
        },
        "date": 1786483271807,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 124000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6891000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 42366000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40422000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c0dd39fb98e59a661581c0035c79217aa156b41",
          "message": "chore(main): release 0.28.0 (#701)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-12T02:32:18+05:00",
          "tree_id": "d767717c30923168aad618aaaced18902051e862",
          "url": "https://github.com/matyushkin/djvu-rs/commit/0c0dd39fb98e59a661581c0035c79217aa156b41"
        },
        "date": 1786485449404,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8249000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49350000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47379000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fdd606445944a7b33d97d0e799f4f654ef250d98",
          "message": "feat(ingest): decode CCITT G4 and PackBits TIFF strips (#694) (#756)\n\nAccept compression 4 (CCITT G4, bilevel only) and 32773 (PackBits) in\nthe raw TIFF strip reader. G4 reuses the existing T.6 decoder in\nsrc/smmr.rs via a new crate-internal decode_g4_rows helper; each strip\nis an independent stream with a fresh all-white reference line.\nBlackIsZero G4 renders inverted, matching libtiff. T6Options\nuncompressed mode, palette+G4, and remaining compressions (CCITT\nRLE/G3, LZW, Deflate, JPEG) keep targeted errors.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-18T10:45:06+05:00",
          "tree_id": "172303d7f4df66efcb254fb2fb4d6e4a04af0405",
          "url": "https://github.com/matyushkin/djvu-rs/commit/fdd606445944a7b33d97d0e799f4f654ef250d98"
        },
        "date": 1787033496218,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 161000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 9425000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53906000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51783000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ec6a12db4251e567f948a6c9767a5c7704ab8cc",
          "message": "feat(ingest): map TIFF X/YResolution tags to default DPI (#694) (#758)\n\n--dpi is now optional. Without it, a TIFF input's XResolution\n(YResolution as fallback) + ResolutionUnit tags set the INFO dpi:\ninch directly, cm converted (x2.54), rationals honored, sane range\n25..=6000. ResolutionUnit 1 (no absolute unit) and missing/unusable\ntags keep the historical 300 default. An explicit --dpi always wins.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-18T16:29:50+05:00",
          "tree_id": "5d77fd9c406df1fdb012be362d5c3d896232acfb",
          "url": "https://github.com/matyushkin/djvu-rs/commit/5ec6a12db4251e567f948a6c9767a5c7704ab8cc"
        },
        "date": 1787054113069,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8288000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49403000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47813000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "afa2c67b43155b803ec4fce5bea606622a924054",
          "message": "perf(ingest): bilevel TIFF fast path straight to JB2 masks (#694) (#759)\n\n* perf(ingest): bilevel TIFF fast path straight to JB2 masks (#694)\n\n1-bit single-sample TIFF pages now decode directly to packed Bitmap\nmasks via png_io::decode_tiff_file_to_bitmaps, skipping the 32x RGBA\nexpansion and the segmentation pass. TIFF packed rows and Bitmap share\nthe MSB-first byte-padded layout, so WhiteIsZero rows copy through and\nBlackIsZero rows invert (padding bits cleared).\n\nThe CLI takes this path for --quality lossless and --quality auto;\nmasks are identical to the fixed-threshold segmentation of the RGBA\nroute, so output bytes do not change. Under auto, 1-bit pages are\nbilevel by construction and resolve to Lossless without pixel\nstatistics (blank 1-bit pages now go lossless too). Any non-1-bit\npage falls the file back to the RGBA route.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs\n\n* docs(perf): record bilevel TIFF fast-path measurements (#694)\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-18T17:05:38+05:00",
          "tree_id": "550925f852827d1b93ae277c5892ac03815e56ee",
          "url": "https://github.com/matyushkin/djvu-rs/commit/afa2c67b43155b803ec4fce5bea606622a924054"
        },
        "date": 1787056152565,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 123000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6023000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35561000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 33962000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4b600d01fd86b9dd660b8302b83f94d8e40eb2c1",
          "message": "chore(main): release 0.29.0 (#757)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-18T20:53:40+05:00",
          "tree_id": "bb5daf3360f4098a81cbce54a3b3966b5eb7d698",
          "url": "https://github.com/matyushkin/djvu-rs/commit/4b600d01fd86b9dd660b8302b83f94d8e40eb2c1"
        },
        "date": 1787070029722,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8356000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49748000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47587000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf20e3b5e28f861a2f772cebc47ce558812cfdf0",
          "message": "feat(ingest): apply TIFF Orientation tag exactly once at ingest (#694) (#760)\n\nThe tiff crate never applies tag 274, so ingest now does it once per\npage: mirrors (2, 4), 180-degree rotation (3), transpose variants\n(5, 7), and 90-degree rotations (6, 8) with swapped dimensions. Both\nthe RGBA route and the bilevel fast path orient identically; for\norientations 5-8 the DPI mapping prefers the stored YResolution,\nwhich becomes the visual horizontal density. Out-of-range values are\ntreated as upright (libtiff-compatible). JPEG EXIF orientation stays\non the #694 follow-up list.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-18T22:40:53+05:00",
          "tree_id": "9b18a2e396b7a15497371b963c4d99b547ca972d",
          "url": "https://github.com/matyushkin/djvu-rs/commit/bf20e3b5e28f861a2f772cebc47ce558812cfdf0"
        },
        "date": 1787076493051,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 161000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8810000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53460000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51509000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "238c21b9e4d642e5b00f81db335bc5cb9871f483",
          "message": "test(ingest): pin CMYK/YCCK JPEG decode behaviour (#694) (#762)\n\nzune-jpeg 0.5 already decodes Adobe CMYK and YCCK JPEGs (baseline and\nprogressive) to RGB with the same profile-free (255-ink)*(255-K)/255 mix\nour CMYK TIFF ingest documents; verified pixel-exact against Pillow on\nfive sample files. The \"not yet supported\" matrix entry was stale.\n\nAdd four regression tests (CMYK, YCCK, progressive, CLI encode round\ntrip), update the supported-input matrix, and drop the follow-up item.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-18T23:19:01+05:00",
          "tree_id": "e92233ba21faacd45013b92bcc702dc10e9f2f31",
          "url": "https://github.com/matyushkin/djvu-rs/commit/238c21b9e4d642e5b00f81db335bc5cb9871f483"
        },
        "date": 1787078718093,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 165000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8234000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 50283000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 48202000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "70908a499184de90537b8151cf9d7e602c70ebeb",
          "message": "feat(ingest): apply JPEG EXIF orientation exactly once at ingest (#694) (#763)\n\nEXIF inherited TIFF's Orientation tag (274, values 1-8), so the pixmap\nreorientation helpers move out of the tiff_ingest module to the shared\ntop level of png_io. decode_jpeg_file_to_pixmap now reads the raw EXIF\nblock zune-jpeg exposes (it never applies orientation itself), parses\ntag 274 from IFD0 in either byte order, and reorients the decoded page\nonce. Malformed EXIF, a wrong entry type, or an out-of-range value\nfalls back to upright, matching the TIFF ingest behaviour.\n\nFour new tests: all eight orientations against hand-written index\npermutations, big-endian EXIF, malformed/out-of-range payloads, and a\nCLI round trip checking the swapped page dimensions.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-18T23:41:37+05:00",
          "tree_id": "0c3b13d6da509c4e434e544c6e824db63b9cc094",
          "url": "https://github.com/matyushkin/djvu-rs/commit/70908a499184de90537b8151cf9d7e602c70ebeb"
        },
        "date": 1787080251960,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 166000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8250999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49723000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47768000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0abae18d5b0ea32f3e3855369ab07b6db2694159",
          "message": "feat(ingest): configurable alpha compositing via encode --background (#694) (#764)\n\nImplement AlphaCompositing::CompositeOnBackground (declared but dead until\nnow): blend every non-opaque RGBA pixel onto a solid background at decode\ntime with deterministic integer rounding, out = (c*a + bg*(255-a) + 127)/255,\nand set alpha to 255. Preserve stays the default and is a no-op.\n\nWire it through the CLI as `djvu encode --background <COLOR>` (RRGGBB hex\nwith optional '#', or white/black), threading an IngestPolicy into all\nencode decode call sites via decode_image_to_pixmap_with_policy. The policy\napplies uniformly to PNG and TIFF (after orientation); JPEG never carries\nalpha and the bilevel TIFF fast path never expands to RGBA.\n\nTests: unit coverage of apply(); integration coverage for PNG and RGBA8\nTIFF compositing (GrayA8 is untestable — tiff 0.9 rejects BlackIsZero with\ntwo samples), the preserve default, CLI colour parsing (white/hex/#hex),\nand rejection of invalid colours. Docs and README updated.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-19T00:14:03+05:00",
          "tree_id": "30722e72bff4624b42ba72560795d48d889260a1",
          "url": "https://github.com/matyushkin/djvu-rs/commit/0abae18d5b0ea32f3e3855369ab07b6db2694159"
        },
        "date": 1787082024975,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8228000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49558000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47647000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e5625060b6ef4a9348870ae414dadc49cfe1e5e",
          "message": "feat(ingest): explicit ICC profile policy via encode --icc (#694) (#765)\n\nAdd IccHandling to IngestPolicy: Ignore (default) decodes pixel bytes as-is\nand drops the embedded profile — the long-standing behaviour, now explicit;\nReject fails with an error naming the source and profile size. DjVu has no\ncontainer for ICC profiles and ingest applies no colour management, so a\nprofile can never survive into the output; the policy makes that explicit\ninstead of silent. A Transform mode would need a colour-management engine\nand stays out of scope.\n\nDetection covers every ingest route: PNG iCCP chunk, JPEG APP2 ICC_PROFILE\nsegment (new decode_jpeg_file_to_pixmap_with_policy, dispatcher now routes\nJPEG through it), TIFF InterColorProfile tag 34675 on every page of the\nRGBA route, and the bilevel fast path (decode_tiff_file_to_bitmaps now\ntakes an IngestPolicy). An unreadable TIFF ICC tag under Reject is an\nerror, not a silent pass.\n\nCLI: `djvu encode --icc <ignore|reject>` (default ignore).\n\nTests: default-ignores + rejects for PNG, JPEG, TIFF, and the bilevel fast\npath, plus CLI end-to-end for both modes. Docs and README updated; the\ninitial #694 target coverage is now complete.\n\nClaude-Session: https://claude.ai/code/session_019AMBnPFkbYDEcPRRwTShTs",
          "timestamp": "2026-08-19T00:42:23+05:00",
          "tree_id": "84bbd7513c9afaf2088017e7b41e564002f285ce",
          "url": "https://github.com/matyushkin/djvu-rs/commit/0e5625060b6ef4a9348870ae414dadc49cfe1e5e"
        },
        "date": 1787083717618,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 160000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8778000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53759000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 54615000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f94a7874434e401db7cee72221bdce2b08db8bcb",
          "message": "chore(main): release 0.30.0 (#761)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-19T01:01:56+05:00",
          "tree_id": "277021b7bae16ed141e7d99fdaa7e59d387d779c",
          "url": "https://github.com/matyushkin/djvu-rs/commit/f94a7874434e401db7cee72221bdce2b08db8bcb"
        },
        "date": 1787085238336,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 125000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6104000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 37969000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35127000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "544d930f97c37f74ff9c658f89350ab385571e8c",
          "message": "ci(lint): allow clippy 1.98 chunks_exact_to_as_chunks pending #768 (#769)\n\n* ci(lint): allow clippy 1.98 chunks_exact_to_as_chunks pending #768\n\nStable clippy 1.98 added chunks_exact_to_as_chunks, which flags every\nconstant-size chunks_exact(N) iteration — ~50 sites across the\nworkspace, mostly hot RGBA decode/encode loops — turning the Lint gate\nred on every PR. Allow the lint in both canonical clippy invocations\n(ci.yml + scripts/check.sh) and track the deliberate as_chunks\nmigration, with benchmarks, in #768. -A unknown_lints keeps pre-1.98\nlocal toolchains green on the same command line.\n\nClaude-Session: https://claude.ai/code/session_019M9Rcr2Un4bMX4917n9XZU\n\n* fix(iw44): initialize payload_start from the branch expression\n\nClippy 1.98 extends needless_late_init across intervening statements and\nflags the declare-then-assign payload_start in decode_chunk. Same\nbehaviour, expression form.\n\nClaude-Session: https://claude.ai/code/session_019M9Rcr2Un4bMX4917n9XZU\n\n* fix(lint): initialize late-declared locals from branch expressions\n\nClippy 1.98 extends needless_late_init to declare-then-assign patterns\nwith intervening statements. Convert the three convertible sites\n(smmr v_offset, diff_fuzz their_level, jbig2 probe inputs) to\nexpression form; borrow-extension holders (pdf fg_owned,\ndjvu_encode owned_pixmap) stay as-is — the lint permits them.\n\nClaude-Session: https://claude.ai/code/session_019M9Rcr2Un4bMX4917n9XZU",
          "timestamp": "2026-08-22T15:27:04Z",
          "tree_id": "ca162586061fd17ae043030ac7c64bae166ccf47",
          "url": "https://github.com/matyushkin/djvu-rs/commit/544d930f97c37f74ff9c658f89350ab385571e8c"
        },
        "date": 1787413821598,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 73,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 99257,
            "range": "± 398",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 131372,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 648019,
            "range": "± 989",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 367996,
            "range": "± 21334",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 951642,
            "range": "± 4551",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 1869,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 8861755,
            "range": "± 171233",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3234009,
            "range": "± 22785",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2076409,
            "range": "± 72150",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 783550,
            "range": "± 1110",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 523063,
            "range": "± 1845",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 198585,
            "range": "± 405",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 7970649,
            "range": "± 97983",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 476776,
            "range": "± 12224",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2076719,
            "range": "± 89148",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 2743721,
            "range": "± 4354",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 56868039,
            "range": "± 4464655",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 116745,
            "range": "± 296",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 18977121,
            "range": "± 362152",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 7365796,
            "range": "± 33601",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2435195,
            "range": "± 4707",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 10232258,
            "range": "± 48018",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 5369096,
            "range": "± 26166",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 43345477,
            "range": "± 439422",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 762259678,
            "range": "± 14889106",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 15057687,
            "range": "± 41234",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 317673801,
            "range": "± 470046",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 13567282967,
            "range": "± 7047530",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 13004948,
            "range": "± 52978",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 14409101,
            "range": "± 119726",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 148077,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 828855,
            "range": "± 1413",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 3591257,
            "range": "± 104840",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 14343012,
            "range": "± 64566",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 855092,
            "range": "± 1281",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 8470597,
            "range": "± 17745",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 8467551,
            "range": "± 4854",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 4629248,
            "range": "± 3110",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 21640910,
            "range": "± 62567",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 75754369,
            "range": "± 308628",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 71096802,
            "range": "± 170190",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 3433989,
            "range": "± 7333",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 13476617,
            "range": "± 21205",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 71390898,
            "range": "± 306461",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 76095186,
            "range": "± 79705",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 73244685,
            "range": "± 70584",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 71986376,
            "range": "± 45440",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 2889094,
            "range": "± 1878",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 3692916,
            "range": "± 1924",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 71477936,
            "range": "± 222611",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 68599272,
            "range": "± 52372",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 67308301,
            "range": "± 120820",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 305661,
            "range": "± 6076",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 3696169,
            "range": "± 22048",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 73242849,
            "range": "± 108970",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 68642933,
            "range": "± 45343",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 8417790,
            "range": "± 11548",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 22401676,
            "range": "± 11897",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 70060,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 70898549,
            "range": "± 74575",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 143824,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 146259,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 70048,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 71712,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 8407959,
            "range": "± 40017",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 8484020,
            "range": "± 8015",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 73183256,
            "range": "± 68039",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 73527698,
            "range": "± 265225",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 68643625,
            "range": "± 40531",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 69061579,
            "range": "± 35111",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 76054,
            "range": "± 1235",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1058347,
            "range": "± 4823",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 17550820,
            "range": "± 16958",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 250163779,
            "range": "± 212685",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 970716198,
            "range": "± 496903",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1348403944,
            "range": "± 759474",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1822140,
            "range": "± 43656",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 432,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 13850082,
            "range": "± 62202",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 5227219,
            "range": "± 30004",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 5223727,
            "range": "± 29390",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 2768189,
            "range": "± 3265",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 20051681,
            "range": "± 61693",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 5529,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 118531,
            "range": "± 10579",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 93572157,
            "range": "± 218953",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 10778661,
            "range": "± 84012",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 253123795,
            "range": "± 920589",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2163139,
            "range": "± 3891",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 28199337,
            "range": "± 96294",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 4882729,
            "range": "± 14075",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 70612079,
            "range": "± 1244293",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 59965054,
            "range": "± 140052",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 61636095,
            "range": "± 114630",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 116216,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 22294411,
            "range": "± 48313",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 124000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6744000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 42109000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40278000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41f3b1a83c610b8e655c8d78f266ab20c2b1d4a9",
          "message": "perf: migrate constant-size chunks_exact(N) to as_chunks (#768) (#770)\n\nClippy 1.98's chunks_exact_to_as_chunks flagged ~82 constant-size\nchunks_exact(N)/chunks_exact_mut(N) sites across 28 files. Migrate them\nall to as_chunks::<N>()/as_chunks_mut::<N>() (stable since 1.88 = MSRV):\nthe compiler sees the chunk length statically, so per-chunk bounds\nchecks disappear. Iterator-adapter heads get an explicit .iter()/\n.iter_mut(); the JB2 bit-unpack sites move from chunks_exact_mut(8) +\ninto_remainder() to the (chunks, tail) tuple. Variable-size\nchunks_exact(stride) and rayon par_chunks_exact_mut stay.\n\nDrop the temporary -A unknown_lints -A clippy::chunks_exact_to_as_chunks\nflags from scripts/check.sh and .github/workflows/ci.yml.\n\nBenchmarks (PERF_EXPERIMENTS.md round 113): render_page/dpi/72 -26.6%,\nrender_corpus_bilevel_dpi 150 -35.0%, render_colorbook -16.3%,\niw44_gray_decode_large/gray_direct -24.2%, jb2_encode_dict -7.6%;\napparent encode regressions are in untouched code paths and flip sign\non re-run (machine noise).\n\nCloses #768\n\nClaude-Session: https://claude.ai/code/session_019M9Rcr2Un4bMX4917n9XZU",
          "timestamp": "2026-08-22T17:57:00Z",
          "tree_id": "7a63b0a632f7779cae3ae094df932af4ef1b9da0",
          "url": "https://github.com/matyushkin/djvu-rs/commit/41f3b1a83c610b8e655c8d78f266ab20c2b1d4a9"
        },
        "date": 1787422963774,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 160000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8768000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53802000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51658000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a096d88c80ce330b61e72afa2368194b75bb2cdb",
          "message": "chore(main): release 0.30.1 (#771)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-23T20:19:47+06:00",
          "tree_id": "5ffcdd5d514036cb2ce22e2228c476adfa25be90",
          "url": "https://github.com/matyushkin/djvu-rs/commit/a096d88c80ce330b61e72afa2368194b75bb2cdb"
        },
        "date": 1787496412443,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 161000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8688000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53556000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51737000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8778a8ce6119618144050a8addc1a33bac11feec",
          "message": "test: cover resource limits, typed validation, jb2 indexed decode, editor errors (#774)\n\nCloses the highest-value coverage gaps found via cargo llvm-cov (mirroring\nCI's `nextest --profile ci --workspace --features cli,tiff` scope):\n\n- src/resource_limits.rs: Display impl was 0% covered (47.62% lines\n  overall); add tests for all 7 ResourceLimitAxis message formats,\n  the missing-fields-default-to-zero fallback, is_empty, and inherited().\n- src/validate.rs: the typed-error resource API (check_document_limits /\n  first_resource_violation) had no direct tests, only its Finding-based\n  sibling; add one test per axis plus a first-violation-wins-in-order\n  test, so both parallel limit-checking code paths are covered.\n- crates/djvu-jb2/src/lib.rs: decode_indexed (used by djvu_encode.rs and\n  djvu_document.rs) had zero coverage; add missing-shared-dict and\n  short-shared-dict error tests, plus indexed-vs-plain-decode parity\n  tests against dict-free and shared-dict fixtures.\n- crates/djvu-iw44/src/lib.rs: add the missing ImageTooLarge header-parse\n  error test (the only untested error arm in decode_chunk's header path).\n- tests/editor.rs: RemoveBookmarks was a wired-but-unexercised\n  EditOperation; add its round-trip test plus the two untested\n  EditError paths (OutputAliasesInput, UnsupportedDocumentShape for\n  indirect DJVM documents).\n\nCoverage (cargo llvm-cov, cli+tiff, ignoring benches/examples/fuzz):\n  lines:     92.79% -> 93.07%\n  regions:   92.45% -> 92.67%\n  functions: 91.77% -> 91.86%\n\nFull workspace suite (1449 tests), fmt, and both clippy gates\n(default and cli+epub, -D warnings) pass.\n\nClaude-Session: https://claude.ai/code/session_019M9Rcr2Un4bMX4917n9XZU",
          "timestamp": "2026-08-25T19:36:00Z",
          "tree_id": "647241583fe60cac797c01735c6bf8cfbc2e954c",
          "url": "https://github.com/matyushkin/djvu-rs/commit/8778a8ce6119618144050a8addc1a33bac11feec"
        },
        "date": 1787687887508,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 99000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5120000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 30524000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 29875000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "15f327081b68c46c516fc5189449a787b92c9ebd",
          "message": "perf(render): separable bilinear bg resampling with per-column table (#775)\n\n* perf(render): separable bilinear bg resampling with per-column table\n\nSplit the general bilinear bg path of composite_rows_bilinear_one into\na vertical pre-blend (once per bg column per row, exact in u16) and a\nhorizontal blend (two multiplies per pixel instead of four), plus a\nper-render BilinearX column table replicating the exact Q48 accumulator.\nByte-identical by algebra; equivalence test covers table vs fallback.\n\nClaude-Session: https://claude.ai/code/session_019M9Rcr2Un4bMX4917n9XZU\n\n* docs(perf): record round 115 separable bilinear resampler\n\nClaude-Session: https://claude.ai/code/session_019M9Rcr2Un4bMX4917n9XZU",
          "timestamp": "2026-08-26T01:41:22Z",
          "tree_id": "36ae62e7a301c0993598b5e06a26c5fd59a5c737",
          "url": "https://github.com/matyushkin/djvu-rs/commit/15f327081b68c46c516fc5189449a787b92c9ebd"
        },
        "date": 1787709999436,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 106000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5222000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 33922000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 31857000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d948caaff19c58477cc98361cf45dd0cf6fccc5",
          "message": "chore(main): release 0.30.2 (#776)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-31T10:25:19Z",
          "tree_id": "0f17e55c6ba0f69b0fc0bcc632f35d888b057cdd",
          "url": "https://github.com/matyushkin/djvu-rs/commit/1d948caaff19c58477cc98361cf45dd0cf6fccc5"
        },
        "date": 1788173447927,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49792000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47439000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d610c986ce7cb07ea517ce47f6d30c5aa80869e",
          "message": "test(ocr): fix as_chunks compile error in preprocess test; gate ocr-onnx in check.sh (#778)\n\nCommit 41f3b1a (#770) migrated chunks_exact(4) to as_chunks() in the\nocr_onnx preprocess test, but as_chunks().0 is a slice, not an\niterator — the test tree stopped compiling. The 'OCR (onnx models)' CI\njob runs only on main pushes (not PRs) and is non-required, so every\nci.yml run on main has been red since 2026-08-25, turning the README /\ncrates.io CI badge to 'failed'.\n\nAdd the missing .iter() and a 'cargo check --all-targets --features\nocr-onnx' step to scripts/check.sh so the local gates catch this class\nof breakage before push.\n\nClaude-Session: https://claude.ai/code/session_019M9Rcr2Un4bMX4917n9XZU",
          "timestamp": "2026-09-01T11:23:39Z",
          "tree_id": "8e3dac7e213ec4ecb759442d66554440594b0369",
          "url": "https://github.com/matyushkin/djvu-rs/commit/1d610c986ce7cb07ea517ce47f6d30c5aa80869e"
        },
        "date": 1788263340562,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8211000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49613000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47522000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8696f72a4cf1d4984f11a17bec6efcd3e827b6da",
          "message": "feat(encode): reuse an existing Sjbz mask on re-encode (#601 follow-up) (#779)\n\nArchival reality is decode -> edit -> re-encode; the layered colour\nprofiles re-segment a rendered composite each cycle, and #601 measured\nthe cost: picture pages drift by dE ~8 per generation, compounding\nwithout bound, because binarization never reproduces the previous mask.\n\nAdd the stabilizer the #601 close-out filed: PageEncoder::with_mask\naccepts the source page's decoded mask (DjVuPage::extract_mask) so\nre-encode skips binarization entirely and the mask layer becomes a\nbit-identical fixed point. Split segment_page so its background half\n(adaptive subsample, mask-excluded block means, diffusion) is callable\naround a supplied mask as segment_page_with_mask; given the same mask\nit is byte-identical to segment_page.\n\nInvalid combinations (bitmap source, Photo profile, mismatched\ndimensions) fail loudly with EncodeError::Unsupported.\n\nTests: decode->render->re-encode over 2 generations keeps the mask\nbit-identical for Quality and Archival; segment_page_with_mask\nreproduces segment_page byte-for-byte; error cases covered.\n\nClaude-Session: https://claude.ai/code/session_019M9Rcr2Un4bMX4917n9XZU",
          "timestamp": "2026-09-01T14:26:19Z",
          "tree_id": "2aed3e1ba9a554619a5839164ac577e5fef87e29",
          "url": "https://github.com/matyushkin/djvu-rs/commit/8696f72a4cf1d4984f11a17bec6efcd3e827b6da"
        },
        "date": 1788274316020,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 118000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6304000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 38682000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 37076000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf39d5ba7a9b1a27bde6d84fccee26a703d81a24",
          "message": "perf(segment): inline derive_background to restore pre-split codegen (#782)\n\nThe #779 refactor outlined segment_page's background tail into\nderive_background; local A/B benching showed a consistent ~2% cost on\nsegment_page_color / encode_color_page_quality*. #[inline] returns both\nto no-significant-change vs the pre-#779 baseline.\n\nAlso records the PR #779 Benchmarks-failure triage in\nPERF_EXPERIMENTS.md: the CI-reported +25% was a degraded runner (58\n\"regressions\" including subsystems the diff never touched), not the\ncode.\n\nClaude-Session: https://claude.ai/code/session_019M9Rcr2Un4bMX4917n9XZU",
          "timestamp": "2026-09-01T15:36:56Z",
          "tree_id": "48e245f697ae86dd694531c9d45321c452c70d78",
          "url": "https://github.com/matyushkin/djvu-rs/commit/bf39d5ba7a9b1a27bde6d84fccee26a703d81a24"
        },
        "date": 1788278400262,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 124000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6747000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 41667000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40047000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "334fbf9d7d4ba48645edfb67b5b26883fc013f1b",
          "message": "quality(segment): validate block classifier on real tier-2 corpus; expose --block-classify and --adaptive-bg-subsample (#562 follow-up) (#783)\n\nRound 97 kept block_classify opt-in on synthetic-only evidence and left\nthe adaptive-BG pairing unmeasured; the flag was also unreachable outside\nwith_segment_options. New probe examples/block_classify_corpus.rs runs\nthe re-encode scenario on 9 real corpus pages: the classifier alone is\nthe size lever (war_1812 photo page total -91%, goody illustration -55%\nwith dE 14.3->6.9, pure text bit-identical); paired with\nadaptive_bg_subsample it becomes the quality lever (mixed newspaper page\nbetter on all axes; illustration dE 14.3->2.0, ssim 0.61->0.93). CLI now\nexposes both knobs for quality/archival encodes, with tests and README\ndocs. Defaults unchanged: +adaptive grows photo-page bytes, so\ndefault-on stays a product decision.\n\nAlso pays down the EXPERIMENTS_INDEX maintenance-rule debt: rows added\nfor rounds 113-115 and the three journal entries since (IW44 slow-unit\ntriage, mask reuse, PR #779 bench triage).\n\nClaude-Session: https://claude.ai/code/session_019M9Rcr2Un4bMX4917n9XZU",
          "timestamp": "2026-09-01T21:45:30Z",
          "tree_id": "88a51da8c89a3a70f21ff69398c191428eca49cd",
          "url": "https://github.com/matyushkin/djvu-rs/commit/334fbf9d7d4ba48645edfb67b5b26883fc013f1b"
        },
        "date": 1788300550299,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 124000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6789000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 42075000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40538000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "50f71cdfcf377cfd9d8bbeabf70c11f61f09bdad",
          "message": "feat(encode): per-page mask reuse on the multi-page bundle path (#779 follow-up) (#784)\n\nAdd encode_djvm_layered_shared_with_masks and\nencode_djvm_layered_shared_with_thumbnails_and_masks, extending the\nsingle-page PageEncoder::with_mask reuse (#779) to the multi-page\nshared-dictionary bundle path.\n\nmasks[i], when Some, is threaded through segment_page_with_mask instead\nof segment_page for pixmaps[i], skipping binarization so a decode ->\nre-encode cycle over a multi-page bundle keeps every page's mask\nbit-identical. None falls back to normal segmentation, so a bundle can\nmix reused and freshly segmented pages. Mismatched masks/pixmaps\nlengths or per-page dimension mismatches return EncodeError::Unsupported,\nmatching PageEncoder::with_mask's validation.\n\nBoth existing public entry points (encode_djvm_layered_shared and\nencode_djvm_layered_shared_with_thumbnails) keep their signatures\nunchanged and now delegate to the shared impl with masks: None.\n\nNo CLI flag is added: the single-page reuse path never exposed one\neither, so there is nothing to extend yet.\n\nBenches (segment_page_color, encode_color_page_quality,\nencode_djvm_layered_shared) show no regression vs. the parent commit,\nwithin noise. See PERF_EXPERIMENTS.md for the full comparison table.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-02T08:17:35+06:00",
          "tree_id": "365f1b084bc82efabcaaa9d6fe05a66a8349ab9f",
          "url": "https://github.com/matyushkin/djvu-rs/commit/50f71cdfcf377cfd9d8bbeabf70c11f61f09bdad"
        },
        "date": 1788316956747,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8297000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49554000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47591000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "117c3e577e7e5d659625671dfb6074d6a0df530c",
          "message": "perf(thumbnail): skip full-res extract_mask on the thumbnail path (round 89 follow-up) (#785)\n\nRound 89's dhat allocation map flagged extract_mask's 12.6 MB (of 47 MB\ntotal) in the thumbnails scenario: a full-resolution JB2 mask canvas\ndecoded only to be immediately max-pool-downsampled to 1/4 resolution\nand discarded, because decode_layers's #607 fast path only fired on a\nwarm re-render, never on the cold first render Document::thumbnails()\nactually does.\n\n- djvu-jb2: decode_downsampled(data, dict, shift) decodes straight into\n  a 1/2^shift-resolution canvas, OR-reducing each symbol bit during\n  blit instead of downsampling afterward. shift=0 is byte-identical to\n  decode (same fast path, zero added cost on the hot path).\n- DjVuPage::extract_mask_sub4() uses it at shift=2; PageLayers::mask_sub4\n  decodes cold via it (or downsamples an already-cached full mask when\n  warm); decode_layers's #607 gate now calls mask_sub4(page) instead of\n  only peeking at an already-warm cache, so the first eligible sub>=4\n  render also skips the full decode.\n\nBilevel thumbnail bench: -23.2% (225.8ms -> 173.3ms, reproduced).\nColor bench: flat, no regression. dhat thumbnails scenario: total\n-26.9% (46.98MB -> 34.35MB, exactly the flagged 12.6MB), peak -30.7%.\nBit-exact equivalence tests at both the jb2-crate and document-API\nlayers; a new render-level regression test proves the cold sub>=4 path\nnever touches the full-decode counter and matches the old warm-mask-sub4\noutput pixel-for-pixel.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-02T08:28:58+06:00",
          "tree_id": "b5da8b8268a5ee99c4b9844dbb3337270a993546",
          "url": "https://github.com/matyushkin/djvu-rs/commit/117c3e577e7e5d659625671dfb6074d6a0df530c"
        },
        "date": 1788318502343,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 160000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8773000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 52704000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51171000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bfd9999b282ce871b7135ae0360556df8094fed9",
          "message": "refactor(encode): split the multi-page encode into named phases (encoder peak-memory step 2) (#788)\n\nencode_djvm_layered_shared_impl's two passes (a `prepare` closure and a\n`build_page` closure, both capturing shared local state) become three\nexplicit, named, top-level functions with doc comments stating exactly\nwhat each phase needs and produces:\n\n- prepare_page (phase 1: per-page mask + background/thumbnail extraction)\n- cluster_shared_dictionary (phase 2: shared JB2 dictionary clustering —\n  needs only the masks, no pixmap)\n- build_page (phase 3: per-page finalize — needs the original pixmap\n  again, only for FGbz colour sampling)\n\nNo behavior, signature, or output change. This is pure preparation for\nthe encoder peak-memory reduction plan's steps 3-4 (precomputing the\nper-CC colour table so the pixmap can be dropped after phase 1, then a\nbounded-window streaming entry point), so those land as small,\nreviewable diffs against a codebase that already states the real\ncross-phase data dependency in code.\n\nVerified byte-identical output across 8 multi-page corpus fixtures (11\nencode runs spanning Quality/Archival profiles and thumbnails) against\nthe parent commit's CLI, and no bench delta (encode_djvm_layered_shared,\nsegment_page_color, encode_color_page_quality all within noise once\nmachine load settled). See PERF_EXPERIMENTS.md for details.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-03T11:36:07+02:00",
          "tree_id": "e884792a86ed4ba3c1ead504356cbec786c17992",
          "url": "https://github.com/matyushkin/djvu-rs/commit/bfd9999b282ce871b7135ae0360556df8094fed9"
        },
        "date": 1788429712076,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 160000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 9169000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53800000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51502000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c100fc802b067f444a82c5face4449cf2c3f85dc",
          "message": "perf(encode): precompute the per-CC colour table in phase 1 (encoder peak-memory step 3) (#792)\n\n* perf(encode): precompute the per-CC colour table in phase 1 (encoder peak-memory step 3)\n\nStep 3 of the encoder peak-memory plan (ENCODE_PHASE_SPLIT/#788 follow-up):\nbuild_page (phase 3 of encode_djvm_layered_shared_impl) needed the original\npixmap a second time solely to sample FGbz colours from the emitted JB2\nblits. foreground_fgbz_from_blits's own doc comment establishes that the\ngeometric decomposition producing those blits (CC extraction, despeckle,\nreading-order sort) does not depend on the shared dictionary — only which\ndict action each blit takes does. So the colour sampling can run in phase 1\nwhile the pixmap is still resident, using the same decomposition.\n\ncrates/djvu-jb2: factored the decomposition out of encode_jb2_dict_with_blits\ninto symbol_boxes_in_emission_order (runs without the entropy encoder) and\nadded encode_jb2_dict_with_symbols, which accepts an already-extracted\ndecomposition and skips re-running it. Without this second addition, phase 1's\nextraction for the colour table would duplicate phase 3's own extraction —\nmeasured as a +28% regression on encode_djvm_layered_shared before the fix.\n\nsrc/djvu_encode.rs: PreparedPage gained cc_symbols/cc_colors, populated by\nprecompute_cc_data in phase 1 (None when lossy_threshold > 0, matching\nforeground_fgbz_from_blits's own restriction). build_page prefers the\nprecomputed pair, falling back to the existing decode-based path otherwise.\n\nThis step does not reduce peak memory by design — the caller still holds\nevery page's pixmap for the call's duration; that only changes in step 4.\nVerified byte-identical on 78 encode cases (every corpus/fixture file, both\nquality profiles, single/multi-page, with/without thumbnails, plus lossless\nand auto-classification paths); dhat t-gmax and RSS-scaling slope essentially\nunchanged (+0.9%/+0.8%, within noise); benches within the ≤3% bar\n(+0.34/-0.22/+0.63%, all \"no change detected\"). See PERF_EXPERIMENTS.md.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* docs(jb2): attach symbol_boxes_in_emission_order's doc comment to its own function\n\nThe step-3 patch left the block sitting above encode_jb2_dict_with_symbols,\nwhich merged it into that function's docs and left the extraction entry\npoint undocumented. Also de-links the two intra-doc references to the\nprivate extract_and_order_ccs, which rustdoc could not resolve.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* docs(jb2): de-link the last private intra-doc reference (extract_ccs)\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-03T22:41:59+02:00",
          "tree_id": "255219d4bdc5d8b1e467b6b8be945bbc02417458",
          "url": "https://github.com/matyushkin/djvu-rs/commit/c100fc802b067f444a82c5face4449cf2c3f85dc"
        },
        "date": 1788469657146,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 167292,
            "range": "± 653",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 163677,
            "range": "± 1608",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 775625,
            "range": "± 2926",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 585505,
            "range": "± 910",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1296921,
            "range": "± 9009",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2570,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10641049,
            "range": "± 24309",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3887056,
            "range": "± 21106",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2602764,
            "range": "± 14889",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 954924,
            "range": "± 2392",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 678048,
            "range": "± 876",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 245806,
            "range": "± 844",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9020744,
            "range": "± 1750200",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 576958,
            "range": "± 6132",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2181925,
            "range": "± 115166",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3412003,
            "range": "± 4413",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 49019435,
            "range": "± 1009576",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 164804,
            "range": "± 235",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 24789801,
            "range": "± 22160",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 9897776,
            "range": "± 20020",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3124259,
            "range": "± 4534",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13255459,
            "range": "± 42390",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6744469,
            "range": "± 22114",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 54839980,
            "range": "± 375918",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 953534037,
            "range": "± 1382644",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 19653810,
            "range": "± 49438",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 439035056,
            "range": "± 2469609",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 17615010354,
            "range": "± 121985853",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 16638312,
            "range": "± 109446",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 11889206,
            "range": "± 45991",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 179705,
            "range": "± 1305",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 805252,
            "range": "± 24986",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 2913319,
            "range": "± 4148",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 10464310,
            "range": "± 41805",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1023482,
            "range": "± 14066",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 10458383,
            "range": "± 26179",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 10464232,
            "range": "± 64366",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5437137,
            "range": "± 21425",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 23148462,
            "range": "± 382287",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 67466309,
            "range": "± 619472",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 60012207,
            "range": "± 412903",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 4266399,
            "range": "± 8863",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 16684757,
            "range": "± 69120",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 60008509,
            "range": "± 1299234",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 66904508,
            "range": "± 102616",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 63840189,
            "range": "± 111569",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 64146040,
            "range": "± 150441",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3456589,
            "range": "± 10388",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4420978,
            "range": "± 3324",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 59485219,
            "range": "± 407711",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 56455665,
            "range": "± 40135",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 56960881,
            "range": "± 42868",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 575587,
            "range": "± 774",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4419984,
            "range": "± 45075",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 63844298,
            "range": "± 140917",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 56463673,
            "range": "± 50777",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 10350795,
            "range": "± 5673",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 26915487,
            "range": "± 17109",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 87011,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 51870426,
            "range": "± 175820",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 178431,
            "range": "± 243",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 176593,
            "range": "± 479",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 87100,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 86216,
            "range": "± 524",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 10351767,
            "range": "± 9454",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 10318624,
            "range": "± 54891",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 63810956,
            "range": "± 34905",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 65573523,
            "range": "± 51188",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 56471184,
            "range": "± 19766",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 58420757,
            "range": "± 41759",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 87752,
            "range": "± 353",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1166030,
            "range": "± 9774",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 22384617,
            "range": "± 20270",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 258668079,
            "range": "± 681475",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1167470904,
            "range": "± 1293740",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1651819812,
            "range": "± 747197",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1870725,
            "range": "± 10837",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 857,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 19389581,
            "range": "± 84091",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6291474,
            "range": "± 32863",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6171917,
            "range": "± 34220",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3280787,
            "range": "± 5617",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 24128602,
            "range": "± 62514",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 6645,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 230097,
            "range": "± 8819",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 110275483,
            "range": "± 380578",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 12850429,
            "range": "± 51059",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 228206969,
            "range": "± 502789",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2600941,
            "range": "± 9983",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 32781426,
            "range": "± 137669",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 6039164,
            "range": "± 17252",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 61610890,
            "range": "± 192977",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 59713015,
            "range": "± 185042",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 57990785,
            "range": "± 61746",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 168847,
            "range": "± 437",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 27457016,
            "range": "± 171193",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8154999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 48947000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47067000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "910641f8e3b2adee674a55003c9fc5c10c59b2d2",
          "message": "perf(encode)!: bounded-window streaming entry point (encoder peak-memory step 4) (#793)\n\n* perf(encode): bounded-window streaming entry point (encoder peak-memory step 4)\n\nAdds encode_djvm_layered_shared_streaming: a new public entry point that\npulls pixmaps one at a time (via a caller FnMut(usize) -> Result<Pixmap, E>\nclosure) up to a small window instead of requiring the whole &[Pixmap]\nup front, so phase 1 can drop each page's pixmap before the next window\nis fetched. PreparedPage now carries width/height so phase 3 (build_page)\nno longer needs the pixmap for INFO sizing; the lossy fallback path\n(which still needs the pixmap) is refused up front rather than silently\nproducing wrong output.\n\nClears the plan's keep bar: dhat t-gmax -72.3% (518.6M -> 143.6M bytes),\nRSS slope -90% (34.05 -> ~3.5 MB/page), 77/77 differential cases\nbyte-identical, and the three tracked benchmarks all within +/-1.5%.\nThe four existing eager entry points are left as-is (not rerouted\nthrough the new closure, which would force per-page cloning); the CLI\nitself is not switched over in this change (step 5).\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* refactor(encode)!: mark EncodeError non_exhaustive\n\ndocs/api-compatibility.md §1 already declares error enums non_exhaustive\n\"in spirit\". Making it literal means the streaming entry point's new\nPageSource variant is the last one to trip the API-breakage gate, which is\nthe end state that gate's own TODO asks for.\n\nBREAKING CHANGE: EncodeError is now #[non_exhaustive]; downstream matches\nneed a _ arm. It also gained the PageSource variant.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-06T08:13:20+02:00",
          "tree_id": "3facac0afe6abbbfc4eb3b7999a8774eba58ea7f",
          "url": "https://github.com/matyushkin/djvu-rs/commit/910641f8e3b2adee674a55003c9fc5c10c59b2d2"
        },
        "date": 1788676719764,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 121000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6036000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35606000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 34053000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9b1c782e36c1bc551ab2fa01d6228ce532082810",
          "message": "perf(encode): stream pages in the CLI encoder (encoder peak-memory step 5) (#794)\n\n* perf(encode): stream pages in the CLI encoder (encoder peak-memory step 5)\n\nSwitch cmd_encode's directory and multi-page TIFF ingestion off the eager\nVec<Pixmap> loop onto encode_djvm_layered_shared_streaming (step 4),\ncutting the CLI's RSS scaling slope from 34.00 to 1.93 MB/page (-94.3%)\nwith zero behavior change: 82/82 differential cases byte-identical, error\nwording unchanged, and wall clock/benches unaffected.\n\nTIFF pages decode lazily via a new LazyTiffPages forward-only reader\n(src/png_io.rs), matching the tiff crate's own forward-only decoder and\nthe streaming source's calling contract exactly; count_pages does a cheap\nIFD-only pass to learn page_count up front without decoding pixels.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* fix(encode): stop leaking TIFF file bytes in LazyTiffPages\n\nPre-merge review of #794 flagged a real defect: LazyTiffPages::open used\nBox::leak to give the decoder a 'static byte buffer, justified by \"the CLI\nexits shortly after encoding\" — but the type is public library API\nre-exported from png_io, and a long-running caller converting many TIFFs\nthrough it would leak every file's compressed size, unboundedly, in a PR\nwhose whole point is bounding memory growth.\n\nFix: give LazyTiffPages a lifetime instead of owning a leaked 'static\nslice. FileDecoder<'a> = Decoder<Cursor<&'a [u8]>> is already\nlifetime-parameterised, so LazyTiffPages<'a> just borrows caller-owned\nbytes. The CLI now reads the TIFF file once with std::fs::read, keeps the\nVec<u8> alive on the stack for the whole encode, and passes borrows of it\nto count_pages (which also now takes &[u8] instead of re-reading the file)\nand to every LazyTiffPages::new it opens across the auto-classify /\nlossless-mask / streaming-encode passes. No leak, no unsafe, no\nself-reference, and one disk read instead of up to four.\n\nRe-verified: make check clean, the 5-case TIFF differential matrix still\nbyte-identical against the rebuilt binary, and the RSS-scaling slope\nunchanged within noise (1.93 -> 1.85 MB/page — the fix only touches the\nTIFF path, which the directory-based scaling script doesn't exercise).\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* docs(perf): measure TIFF -q auto's doubled decode instead of assuming parity\n\nThe doc comment on encode_tiff_page_bundle claimed TIFF input pays the\nsame one-extra-decode-per-page cost as directory input under -q auto,\nbut for TIFF this is a genuinely new doubled pixel decode (classify\npass + streaming encode pass), not a reuse of one decode. Measured the\nworst case (an all-bilevel multi-page TIFF, where the classify loop\ncannot break early) with hyperfine: 8 pages 649.8ms -> 651.0ms\n(+0.18%), 24 pages 1.948s -> 1.948s (~0%) -- within noise, since JB2\nmask encoding dominates wall clock far more than TIFF decode does.\nKept as a stated, measured trade rather than optimized, against the\n94%+ per-page memory win from step 5.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-06T11:06:42+02:00",
          "tree_id": "d381d26ecbd53ad52b8936af102c27b41f3b329a",
          "url": "https://github.com/matyushkin/djvu-rs/commit/9b1c782e36c1bc551ab2fa01d6228ce532082810"
        },
        "date": 1788686990292,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 125000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6939000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 41385000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 39804000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae9b8434c077f6ecd65cec93f5ce8e167ddefa96",
          "message": "chore(main): release 0.31.0 (#780)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-06T20:46:11+02:00",
          "tree_id": "a4c1bfc9a4a60db0a23e89bd00ee7c06a738c102",
          "url": "https://github.com/matyushkin/djvu-rs/commit/ae9b8434c077f6ecd65cec93f5ce8e167ddefa96"
        },
        "date": 1788721906973,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8552000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49556000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47817000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a9edf571594364419d912fffbd2c7b1f5a995953",
          "message": "feat(api)!: mark every public error enum #[non_exhaustive] (#796)\n\ndocs/api-compatibility.md §1 has always said error enums are\n\"#[non_exhaustive] in spirit\" — consumers must not rely on the absence of\nvariants, and adding one is a compatible change. Only EncodeError (#793)\nactually carried the attribute; the other 33 relied on review alone.\n\nThe cost of the gap is the API-breakage gate. cargo-semver-checks cannot tell an\nintended new variant from an unintended break on an exhaustive enum, so\napi-stability.yml has run with continue-on-error since #695: it reports findings\nbut blocks nothing, which means a real, unintended break passes CI just as\nquietly as an intended one. Marking the enums is what lets that gate become a\nhard failure.\n\nMarks all 33 remaining public error enums across the facade crate and the five\nworkspace codec crates. Right after the 0.31.0 release is the cheapest possible\nmoment: the whole batch rides one minor bump instead of 33 separate ones.\n\nOne in-crate fallout: validate.rs's iff_error_code matched IffError (a different\ncrate) exhaustively. Added a `_` arm mapping to a generic \"iff.invalid\" code —\na future parse failure is still a malformed container, so it belongs in the\nreport rather than being dropped from it.\n\napi-stability.yml's TODO(#695) is updated, not resolved. The gate cannot be\nflipped in this PR: cargo-semver-checks compares against the last *published*\nrelease, so until 0.32.0 ships this reads as 33 intended breaks. The follow-up\nPR that deletes continue-on-error is the one that closes #695.\n\nBREAKING CHANGE: every public error enum is now #[non_exhaustive]. Downstream\ncode that matches on one exhaustively must add a `_` arm. Variant names, their\npayloads, and every Display/Error impl are unchanged.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-07T19:55:27+02:00",
          "tree_id": "16a8ceee3fa81ceddb14fef193a822da2b2c2e2a",
          "url": "https://github.com/matyushkin/djvu-rs/commit/a9edf571594364419d912fffbd2c7b1f5a995953"
        },
        "date": 1788805152479,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 122000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6144000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 36258000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 34725000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8bae381dd688b9f4f66e93966a9522d043f348f3",
          "message": "chore(main): release 0.32.0 (#797)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-07T20:25:10+02:00",
          "tree_id": "d7c538124ca6050c526cec584ff208bff25ec2b0",
          "url": "https://github.com/matyushkin/djvu-rs/commit/8bae381dd688b9f4f66e93966a9522d043f348f3"
        },
        "date": 1788807047217,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8560000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49919000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47861000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d4748db092b71718d4453e48d939a2e6a581a88",
          "message": "fix(render): count IW44 chroma planes in the render-cache budget (#799)\n\n`PageLayers::cached_bytes` sized a cached `Iw44Image` as `width * height * 2`.\nThat is the luma plane alone. A colour page's `Iw44Image` holds three\n`PlaneDecoder`s — luma at full resolution plus two half-resolution chroma\nplanes — so the real cost is ~1.5x the formula, and it was the largest field in\nthe sum. `DjVuDocument::render_cache_bytes()` reported 38% of the memory really\nheld on a colour book.\n\nThat number is not cosmetic: `enforce_cache_budget` is the read path's only\nautomatic memory bound, and it evicts until the *reported* total fits. A caller\nasking for a 16 MiB ceiling actually held ~52 MB.\n\nNew additive `Iw44Image::heap_bytes()` sums the three planes' real `Vec`\ncapacities; `cached_bytes` calls it. The eviction policy is untouched — it was\nbeing fed a number 2.6x too small.\n\nMeasured on tests/fixtures/colorbook.djvu (2.9 MB, 16 colour pages, rendered\nat 150 dpi), with a counting global allocator:\n\n  reported slope  2 307 447 -> 6 083 170 B/page\n  real slope      6 083 234 B/page (unchanged)\n  accuracy        38% -> within 0.001%\n\n  enforce_cache_budget(16 MiB), all 16 pages:\n  retained  52.29 MB -> 15.43 MB  (-70.5%)\n  peak      57.56 MB -> 26.98 MB  (-53.1%)\n\nBilevel pages carry no BG44 and are byte-identical before and after.\n\nNew tests/decode_cache_accounting.rs guards it: one #[test] (the allocator\ncounter is process-global), asserting the reported slope stays within 85-115%\nof the real one, plus a control that the fixture really is a colour book. Runs\nin 2.71 s debug. Sabotage-checked against the old formula.\n\nNo hot path changed: `cached_bytes` runs only when a caller asks for the number.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-08T23:41:50+02:00",
          "tree_id": "8cdae06f4a8354f39c8a0b167d2690f01dc0e224",
          "url": "https://github.com/matyushkin/djvu-rs/commit/0d4748db092b71718d4453e48d939a2e6a581a88"
        },
        "date": 1788905311915,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 162000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8670000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53520000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51063000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "92dc1c40eb99ca245744fc4584a82e483fcb3d11",
          "message": "perf(render): stop thumbnails from retaining a full-size page decode (#802)\n\nA 128 px thumbnail lands on the `subsample > 4` render branch. That branch\nmemoised `PageLayers::bg44_partial` — the first BG44 chunk — and cached\nnothing it derived from it. A \"partial\" `Iw44Image` decodes about 4x faster\nthan a full one but is exactly as large: `PlaneDecoder` allocates the whole\ncoefficient grid up front. So a thumbnail retained 5.85 MB per page, 96 % of\nwhat a full 150 dpi render retains, and re-ran the RGB conversion anyway.\n\nThe branch now reuses an already-cached partial image but never populates the\nslot itself; otherwise it decodes into a local image that drops with the call.\nA new `bg_rgb_subhi: OnceLock<Option<(u32, Pixmap)>>` memoises the ~90 KB\n*result* instead, keyed by its subsample, alongside the existing s1/s2/s4\ntiers.\n\nThumbnail-grid peak, counting global allocator:\n\n  colorbook.djvu       377 234 457 -> 32 672 453 B  (-91.3 %)\n  conquete_paix.djvu   473 514 659 -> 49 238 249 B  (-89.6 %)\n  czech.djvu           116 413 137 ->  4 365 955 B  (-96.2 %)\n  goody_twoshoes.djvu   88 913 371 -> 12 289 663 B  (-86.2 %)\n  bilevel / 1-page     unchanged (within 0.05 %)\n\nNo time trade: the new memo also skips the repeated wavelet reconstruction,\nso a repeat grid is 2.6-16x faster (colorbook 31.3 -> 7.2 ms). Every\nthumbnail is byte-identical before and after (FNV hash over all pixmaps and\ndimensions, nine documents).\n\nGuarded by tests/thumbnail_peak_memory.rs: retained *and* peak slope must\nstay under a quarter of a full render's retained slope (measured share 6 %),\nwith a control that the fixture really is a colour book. Sabotage-checked —\nreverting the fix fails it at 96 %.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-09T08:18:02+02:00",
          "tree_id": "eccf5d2f2febb55ec94f9c1768d4f6b878fb5d79",
          "url": "https://github.com/matyushkin/djvu-rs/commit/92dc1c40eb99ca245744fc4584a82e483fcb3d11"
        },
        "date": 1788936077054,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 122000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6020000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35479000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 33772000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2bba3c88501d8ef8054c84cb05b03c51ee5f40c2",
          "message": "fix(render): keep the 1:1 bilevel fast path inside the mask (#805)\n\nINFO declares the page size; the JB2 mask carries its own, and nothing\nmakes the two agree. The 1:1 bilevel fast path followed the declared\nsize on both indices and walked off the end of the mask data. On\ntests/fixtures/boy_jb2.djvu with the declared size raised by 64 px:\nwidth +64 panicked on the column index, height +64 on the row range.\n\nClamp both to the mask's own dimensions. Well-formed files, where the\nsizes agree, render byte-identically. Found by LunarWerxs with a\nstructure-aware mutation fuzzer, and reported from a Windows thumbnail\nhost built with panic = \"abort\", where the panic took the shell's\nthumbnail process down.\n\nRegression test in tests/panic_free_corpus.rs, one case per index,\nrendering at the size the mutated INFO chunk declares — the only size\nthat reaches this path.\n\nSupersedes #801.\n\nCo-authored-by: LunarWerxs <duhjipadm@gmail.com>\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-10T11:30:39+02:00",
          "tree_id": "424bd82de14d5cd96ff87e86c11f5fa9a4cc45be",
          "url": "https://github.com/matyushkin/djvu-rs/commit/2bba3c88501d8ef8054c84cb05b03c51ee5f40c2"
        },
        "date": 1789034218845,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 161000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8678000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53236000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51422000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00db3971f2419834d32aca88dfe6c6114ae54912",
          "message": "chore(main): release 0.32.1 (#800)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-10T11:32:34+02:00",
          "tree_id": "7d5cee90325d488378c99b1a8d14e29f0320ddfa",
          "url": "https://github.com/matyushkin/djvu-rs/commit/00db3971f2419834d32aca88dfe6c6114ae54912"
        },
        "date": 1789035725901,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8202999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49265000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47674000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a031d32a8a2dec6e09f04f7264ab8cb0272bff2f",
          "message": "feat(render)!: bound the page render caches by default (#807)\n\nRendering a page memoises what it decoded — the IW44 background, the JB2\nmask, the converted RGB pixmaps, the composited tiles. Nothing bounded it.\nA reader that only renders grew about 5.3 MB per page of a colour book and\nnever gave any of it back: the whole 62-page colorbook fixture peaked at\n338 241 721 B.\n\nThe eviction API existed and could not be reached from a render. Every\nentry point took `&mut self`, every render holds a shared `&DjVuPage`. The\ncause is the storage: twelve `OnceLock<Option<T>>` slots, and `OnceLock`\nfills through `&self` but empties only through `&mut self`.\n\nThree parts:\n\n- `CacheSlot<T>` = `RwLock<Option<Option<Arc<T>>>>` replaces `OnceLock`.\n  The initialiser runs outside the lock; racing threads may both compute\n  and the first store wins, as `OnceLock` already did.\n- Cached layers are handed out as `Arc<T>`, not `&T`. This is the safety\n  argument and the break: eviction under a shared borrow is only sound if\n  the reader owns what it was given. The internal layer helpers move from\n  `Cow<'a, T>` to `Arc<T>` for the same reason.\n- New `src/render_cache.rs`: a process-wide ceiling, 256 MiB by default.\n  Each page cache registers a `Weak` handle; each fill re-measures only\n  its own page into one global counter, so the hot path never walks the\n  registry; a sweep drops least-recently-rendered caches when the total\n  crosses the ceiling. `set_budget(usize::MAX)` restores 0.32 behaviour.\n\nMeasured on colorbook.djvu, 62 pages at full resolution: 338 241 721 B\nuncapped against 268 021 244 B under the default ceiling. Against a\n16 MiB ceiling the first 8 pages fill to 15 331 445 B over pages 0-2 and\nthen hold 15 740 637…16 486 397 B; uncapped the same 8 reach 42 849 264 B\nand keep climbing. The overshoot of at most one page's cache is by design:\nthe page being filled is never an eviction candidate.\n\nBREAKING CHANGE: `DjVuPage::decoded_bg44`, `decoded_bg44_partial`,\n`decoded_mask` and `decoded_fg44` return `Option<Arc<T>>` instead of\n`Option<&T>`. `Arc<T>` derefs to `T`, so most call sites are unchanged.\nSix eviction methods relax `&mut self` to `&self`, which only admits more\ncallers. Recorded in docs/api-compatibility.md §2 and §7.\n\nGuarded by tests/render_cache_budget.rs (5 tests).\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-16T08:27:59+02:00",
          "tree_id": "46f3ccde6086f027d1edc273b6c2a28418b39595",
          "url": "https://github.com/matyushkin/djvu-rs/commit/a031d32a8a2dec6e09f04f7264ab8cb0272bff2f"
        },
        "date": 1789541600988,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 166000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8160000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49324000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47565000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bffcf36e27bb575503f10f9227447057bf496007",
          "message": "feat(python): export documents to PDF, EPUB, CBZ and TIFF (#809)\n\n* chore(lint): run clippy over the tiff feature tree\n\n`scripts/check.sh` lints the default tree and `cli,epub`. Nothing linted\n`tiff`, so `png_io`'s TIFF ingest path never saw clippy. The Python\nbindings now compile that feature, and it fails `-D warnings` at once.\n\nThe finding is real but its suggestion is not: clippy reads\n`match v.into_u16() { Ok(o @ 1..=8) => o, _ => 1 }` as `unwrap_or(1)`,\nwhich would pass 0 and 9 straight through. The range check is the point —\nTIFF defines orientation 1..=8 and files carry other values. Split the\nread from the check so both are visible.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* feat(python): export documents to PDF, EPUB, CBZ and TIFF\n\nThe bindings covered reading only. Converting a document meant leaving\nPython for the Rust crate or the `djvu` CLI, which is the one thing a\nPython caller is least able to do from inside a script.\n\nEight methods on `Document`, two per format. `to_pdf()`, `to_epub()`,\n`to_cbz()` and `to_tiff()` return the bytes. `write_pdf(path)` and its\nthree siblings stream the same output into a file and hold one page at a\ntime, so a long book costs what one page costs. All eight release the\nGIL for the whole conversion — an export renders every page, and that is\nthe heaviest thing this module does.\n\nOptions follow the Rust ones, named as Python keywords: `dpi`,\n`jpeg_quality`, `adaptive`, `ccitt_g4` and `mrc` for PDF; `title`,\n`author`, `language`, `modified` and `reflowable_text` for EPUB;\n`rotation` in degrees and a `pages` subset for CBZ; `mode` and\n`bilevel_compression` as plain strings for TIFF. A bad string or a\ndiagonal rotation raises `ValueError` before any work starts. A failed\nconversion raises the new `djvu_rs.ExportError`, under `djvu_rs.Error`.\n\nTwo additions on the Rust side carry it:\n\n- `Document::inner()` hands the export entry points the `DjVuDocument`\n  this handle already parsed, instead of parsing the bytes twice.\n- `cbz::djvu_to_cbz_writer` is the streaming counterpart of\n  `djvu_to_cbz`, the form the other three formats already had.\n\nBoth are additive.\n\n18 new tests in djvu-py/tests/test_export.py: magic bytes for each\nformat, byte-for-byte equality between `to_x()` and `write_x()` (the\nin-memory form wraps the streaming one, so a difference means the file\npath took another route), the EPUB title reaching the OPF metadata, the\nCBZ page subset and entry names, and every rejected argument.\n\n`make -C djvu-py py-test` also runs twice in a row now: `uv venv` failed\non an existing directory.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-16T18:15:09+02:00",
          "tree_id": "c99e04c97aeaaf2c8047368fc283f26855aaf6e4",
          "url": "https://github.com/matyushkin/djvu-rs/commit/bffcf36e27bb575503f10f9227447057bf496007"
        },
        "date": 1789576869429,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8186999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49638000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47547000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "bffcf36e27bb575503f10f9227447057bf496007",
          "message": "feat(python): export documents to PDF, EPUB, CBZ and TIFF (#809)\n\n* chore(lint): run clippy over the tiff feature tree\n\n`scripts/check.sh` lints the default tree and `cli,epub`. Nothing linted\n`tiff`, so `png_io`'s TIFF ingest path never saw clippy. The Python\nbindings now compile that feature, and it fails `-D warnings` at once.\n\nThe finding is real but its suggestion is not: clippy reads\n`match v.into_u16() { Ok(o @ 1..=8) => o, _ => 1 }` as `unwrap_or(1)`,\nwhich would pass 0 and 9 straight through. The range check is the point —\nTIFF defines orientation 1..=8 and files carry other values. Split the\nread from the check so both are visible.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* feat(python): export documents to PDF, EPUB, CBZ and TIFF\n\nThe bindings covered reading only. Converting a document meant leaving\nPython for the Rust crate or the `djvu` CLI, which is the one thing a\nPython caller is least able to do from inside a script.\n\nEight methods on `Document`, two per format. `to_pdf()`, `to_epub()`,\n`to_cbz()` and `to_tiff()` return the bytes. `write_pdf(path)` and its\nthree siblings stream the same output into a file and hold one page at a\ntime, so a long book costs what one page costs. All eight release the\nGIL for the whole conversion — an export renders every page, and that is\nthe heaviest thing this module does.\n\nOptions follow the Rust ones, named as Python keywords: `dpi`,\n`jpeg_quality`, `adaptive`, `ccitt_g4` and `mrc` for PDF; `title`,\n`author`, `language`, `modified` and `reflowable_text` for EPUB;\n`rotation` in degrees and a `pages` subset for CBZ; `mode` and\n`bilevel_compression` as plain strings for TIFF. A bad string or a\ndiagonal rotation raises `ValueError` before any work starts. A failed\nconversion raises the new `djvu_rs.ExportError`, under `djvu_rs.Error`.\n\nTwo additions on the Rust side carry it:\n\n- `Document::inner()` hands the export entry points the `DjVuDocument`\n  this handle already parsed, instead of parsing the bytes twice.\n- `cbz::djvu_to_cbz_writer` is the streaming counterpart of\n  `djvu_to_cbz`, the form the other three formats already had.\n\nBoth are additive.\n\n18 new tests in djvu-py/tests/test_export.py: magic bytes for each\nformat, byte-for-byte equality between `to_x()` and `write_x()` (the\nin-memory form wraps the streaming one, so a difference means the file\npath took another route), the EPUB title reaching the OPF metadata, the\nCBZ page subset and entry names, and every rejected argument.\n\n`make -C djvu-py py-test` also runs twice in a row now: `uv venv` failed\non an existing directory.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-16T18:15:09+02:00",
          "tree_id": "c99e04c97aeaaf2c8047368fc283f26855aaf6e4",
          "url": "https://github.com/matyushkin/djvu-rs/commit/bffcf36e27bb575503f10f9227447057bf496007"
        },
        "date": 1789578375988,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 143000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7159000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 43717000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 42065000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a282619a0fa9ba3fc9d7e77b4bf6c5764481b690",
          "message": "chore(main): release 0.33.0 (#810)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-18T12:47:38+02:00",
          "tree_id": "a9a56b1c0fcd0e8671f3af876615f374ddf84f79",
          "url": "https://github.com/matyushkin/djvu-rs/commit/a282619a0fa9ba3fc9d7e77b4bf6c5764481b690"
        },
        "date": 1789729974845,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8176000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49515000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47566000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8bf8436763aeac1483f2c88c2472e0cbe296da62",
          "message": "perf(render): composite large backgrounds in bands (#811) (#817)\n\nA page whose IW44 planes exceed the 128 MiB banding threshold no longer\nmaterialises its whole RGBA background. `Iw44Image::rgb_band_rows()` and\n`rgb_rows(a..b)` expose the banded reconstruction, and the compositor\nwalks the output in bands (`Background::Banded`, `for_each_bg_band`,\n`PlaneView`) sized so each band's plane rows fit the budget. Pages below\nthe threshold keep the whole-pixmap path and are byte-identical.\n\nFull-resolution render of the 6780x9148 fixture: 652 451 496 ->\n405 118 040 B (-37.9 %); `render_streaming` 157 024 280 B (1.27 planes,\nnew guard). Repeated full draws of such a page are slower (325 -> 900 ms)\nbecause the 248 MB background is no longer cached; first draws and all\nordinary pages are unchanged. 870 output hashes match `main`.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-21T12:09:43+02:00",
          "tree_id": "406caee40b566a07239f0b3c0b6404cc87f427dd",
          "url": "https://github.com/matyushkin/djvu-rs/commit/8bf8436763aeac1483f2c88c2472e0cbe296da62"
        },
        "date": 1789986878064,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8247999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49261000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47355000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "42749b4fadbd1d3df813f495cc40ba4cd2d70206",
          "message": "perf(render-cache): evict per layer, not per page (#813) (#820)\n\nThe process-wide governor ranked pages by one tick each and dropped the\nleast-recently-rendered page's cache whole, so a page's warm mask went\nwith its stale full-resolution pixmap, and the documented overshoot was a\npage's cache (5.3 MB on colorbook).\n\nEach `CacheSlot` now records its size, resident bytes and a last-used\ntick; a `CacheLayer` trait covers the twelve slots and the tile store, and\n`render_cache::sweep` drops the stalest layers across all pages until the\ntotal is under the ceiling, protecting only the layer being filled. The\novershoot bound shrinks from one page to one layer. A reader that turns\npages at full resolution while refreshing an eight-thumbnail strip under a\n16 MiB ceiling renders its thumbnails in 3.92 ms instead of 7.95 ms\n(-51 %), the same as with no ceiling; the render benches are within\nnoise. `DjVuDocument::enforce_cache_budget` stays page-granular; no public\nAPI changed.\n\nGuards: `tests/render_cache_budget.rs` gains the 16 MiB band test, the\n\"stale background goes, warm mask stays\" test and the held-layer test;\nthe long-read overshoot allowance tightens to one layer.\n\nPERF_EXPERIMENTS.md RENDER_CACHE_LAYER_EVICT + EXPERIMENTS_INDEX.md row;\ndocs/api-compatibility.md §7 says \"at most one layer\".\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-21T13:19:00+02:00",
          "tree_id": "a345fb044a20afa6ac0f7a24610285950d7ab2f6",
          "url": "https://github.com/matyushkin/djvu-rs/commit/42749b4fadbd1d3df813f495cc40ba4cd2d70206"
        },
        "date": 1789990956488,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 121000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6027000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35763000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 33874000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aa043beb419b63804f3e811431619c8a501ca479",
          "message": "feat(pixmap): add fallible Pixmap::try_new, deprecate new (#815) (#821)\n\n`Pixmap::new` returned an empty 0x0 pixmap when `width * height`\noverflowed `usize` or exceeded the 64 Mi-pixel cap, so a runaway size\nbecame a blank image downstream instead of an error.\n\n- `Pixmap::try_new` / `Pixmap::try_white` return `Result<Pixmap,\n  PixmapError>`; `PixmapError` (`#[non_exhaustive]`) has `Overflow\n  { width, height }` and `TooLarge { width, height, pixels, max }`,\n  implements `Display` and `core::error::Error`, no new dependency.\n- `Pixmap::MAX_PIXELS` is public.\n- `Pixmap::new` stays, deprecated since 0.34.0, implemented as\n  `try_new(..).unwrap_or_default()`. `Pixmap::white` keeps its lenient\n  behaviour and routes through `try_white`.\n- IW44 decode paths (`to_rgb_subsample`, `rgb_rows`) use `try_new` and\n  map `PixmapError` into `Iw44Error::ImageTooLarge`.\n- `scale_lanczos3` is fallible; the Lanczos render post-pass reports a\n  refused output as `RenderError::ResourceLimit` (axis\n  `RenderOutputPixels`, limit `MAX_PIXELS`) via `From<PixmapError> for\n  RenderError`; `Overflow` maps to `InvalidDimensions`. The thumbnail\n  encoder's call is bounded by `THUMBNAIL_MAX_SIDE` and `expect`s.\n- Every in-tree `Pixmap::new` call (tests, examples, benches, README\n  example) migrated to `try_new(..).expect(..)`.\n- Unit tests for both `PixmapError` variants (`Overflow` is only\n  reachable on 32-bit targets; the test is `cfg`-gated), the boundary\n  at exactly `MAX_PIXELS`, the deprecated `new` fallback, and the two\n  error mappings. Coverage comment at the old lines 42/45 updated.\n- `docs/api-compatibility.md`: `Pixmap::new` added to the deprecated\n  surfaces table.\n\nCloses #815\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-21T18:39:19+02:00",
          "tree_id": "109274b51c0d4f597b1ef02cb00013f8aaaca38d",
          "url": "https://github.com/matyushkin/djvu-rs/commit/aa043beb419b63804f3e811431619c8a501ca479"
        },
        "date": 1790010163344,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 125000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6757000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 41760000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 39673000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "db0ffcce39e39c0cbd24feda6ef56b8e2f06f02c",
          "message": "feat(optimizer): report progress per component and phase (#814) (#822)\n\n* feat(optimizer): report progress per component and phase (#814)\n\nSlice 1 of #814: progress callbacks.\n\n`Optimizer::with_progress(hook)` installs an `Fn(&ProgressEvent) + Send +\nSync` hook. The optimizer calls it on the calling thread, once per\ncomponent per phase, after the component is handled. `plan` reports the\n`plan` phase; `optimize` reports `plan`, then `rewrite`, then `verify`.\nComponents are the root's children of a bundled DJVM, or the single root\nFORM otherwise. Within one phase the index increases by one per event and\n`bytes_so_far` never decreases.\n\nThe `verify` phase is new: `optimize` re-parses its own output and fails\nwith the new `OptimizeError::Verification` variant instead of returning\nbytes whose page count differs from the input's.\n\nThe hook lives on `Optimizer` (a private field, manual `Debug`), not on\n`OptimizationRequest`: a new pub field on the constructible request would\nbe a semver break and would cost it `PartialEq`. No plan/report field and\nno JSON output changes in this slice.\n\n`djvu optimize` shows a one-line progress indicator on stderr when stderr\nis a terminal and clears it before printing the JSON; a pipe sees neither\nthe line nor its escape codes.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* fix(optimizer): keep Optimizer unwind-safe with a hook installed (#814)\n\nThe `dyn Fn` behind the progress hook dropped `UnwindSafe` and\n`RefUnwindSafe` from `Optimizer`, which the semver gate reports as a major\nbreak against 0.33.0. The optimizer holds no state a panic can leave\nhalf-updated, so the auto traits are implemented explicitly, with a unit\ntest that pins them.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-21T18:39:58+02:00",
          "tree_id": "8f68d8b4e777103404cd09a56fba6fa0a62bddb4",
          "url": "https://github.com/matyushkin/djvu-rs/commit/db0ffcce39e39c0cbd24feda6ef56b8e2f06f02c"
        },
        "date": 1790011688901,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8236000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49229000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47861000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47156ff026d4b95a7a58aec3b3baf2deac5bc6b5",
          "message": "feat(optimizer): cooperative cancellation between components (#814) (#823)\n\nSlice 2 of #814: cancellation.\n\n`Optimizer::with_cancel(hook)` installs an `Fn() -> bool + Send + Sync`\nhook, the same cooperative contract as `ExportObserver::cancelled`. The\noptimizer polls it before parsing the input and before each component of\neach phase. Once it returns `true`, `plan` and `optimize` return the new\n`OptimizeError::Cancelled` variant; no partial output is ever returned\nand the progress events reported before the stop are exactly those of\nthe components that were handled.\n\nRewrites are now applied one component at a time in plan order, so a\nstop in the `rewrite` phase lands on a component boundary. Plan paths\nname positions in the input, so each removal is adjusted by the earlier\nremovals in the same parent; a test with three FREE chunks around an\nunknown chunk pins that.\n\nThe `djvu` binary stages its output only after `optimize` succeeds, so a\ncancelled run leaves no file behind; it installs no signal handler.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-21T22:58:58+02:00",
          "tree_id": "1431efc48e9cdf82be920655d2872ec03dc1c140",
          "url": "https://github.com/matyushkin/djvu-rs/commit/47156ff026d4b95a7a58aec3b3baf2deac5bc6b5"
        },
        "date": 1790025759121,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 121000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6023000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35798000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 33873000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7944c8a231e66f7b963892abef646a6bb5b4784e",
          "message": "feat(optimizer)!: quality-aware archival re-encode (#814) (#824)\n\n* feat(optimizer)!: quality-aware archival re-encode (#814)\n\nThe archival preset now does measured lossy work. With a quality floor\n(`--max-ssim-loss L` / `OptimizationRequest::with_max_ssim_loss`) it\nre-encodes each page's IW44 background and keeps the result only when it\nis both smaller than the input and within the floor: `1 - ssim <= L`,\nSSIM measured between the layer decoded from the input and the layer\ndecoded from its replacement. The search is a bisection over the IW44\nslice count from one slice up to the count the input carries, so the\n`plan` phase carries the cost; `optimize` reuses the payloads its plan\nencoded and never encodes a page twice.\n\nJB2 text masks are re-encoded only on request (`--lossy-text` /\n`with_lossy_text(true)`), with lossy symbol matching under the same\nfloor, measured on the mask rendered as ink on paper. Masks that use a\nshared (INCL) or page (Djbz) dictionary are skipped. Without a floor the\narchival preset re-encodes nothing and warns which knob enables it.\nPages left untouched are counted in one warning per reason.\n\nPlan and report gain per-component `quality` (`ssim`, `ssim_loss`,\n`slices`) and a top-level `min_ssim`. `quality_floor_met` is now\nmeasured rather than declared.\n\n`DjVuDocumentMut::replace_leaves_by_id` (crate-private) replaces every\nleaf of one ID inside a FORM by a new list of payloads, so a re-encode\ncan change the number of BG44 chunks. `apply_rewrites` now shifts a\npath at every depth by the FREE chunks removed ahead of it; before, a\nFREE at the root ahead of a page plus a FREE inside that page would have\nremoved the wrong leaf.\n\nReal fixtures, `--preset archival --max-ssim-loss 0.02 --lossy-text`:\nboy 4803 -> 3362 B, chicken 12440 -> 9150 B, carte 154282 -> 147736 B,\ncolorbook 2925013 -> 2442462 B (62 pages, min_ssim 0.980, 17.6 s).\n\nBREAKING CHANGE: `OptimizationRequest`, `RewriteAction`,\n`RewrittenComponent`, `OptimizationPlan` and `OptimizationReport` are\nnow `#[non_exhaustive]`. `RewriteAction` gains `ReencodeBackground`\nand `ReencodeMask`; `RewrittenComponent` gains `quality:\nOption<ComponentQuality>` and drops `Eq`; `OptimizationPlan` and\n`OptimizationReport` gain `min_ssim: Option<f64>`;\n`OptimizationRequest` gains `lossy_text` (`with_lossy_text`). Match\narms on `RewriteAction` need a wildcard; struct literals must go\nthrough the constructors. JSON adds `\"quality\"` per component and\n`\"min_ssim\"` at the top level. Recorded in docs/api-compatibility.md §2.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* ci(api-stability): let a declared break set the semver release type (#814)\n\nThe semver gate derived its release type from Cargo.toml alone, so a\nPR that declares an intended break the way release-please reads it (a\n`!` in the title or a `BREAKING CHANGE:` footer) went red with no way\nto go green except a hand bump of the version, which\nscripts/check_package_versions.sh and the release-please manifest both\nforbid. A new step reads the declaration (PR title on pull_request,\nsquash subject on push) and passes `release-type: minor`, the breaking\naxis on 0.x; undeclared PRs keep the version-derived type, and a\ndeclared PR still fails on any break beyond a minor bump.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* ci(api-stability): a declared break is release-type major, not minor (#814)\n\ncargo-semver-checks takes an explicit `--release-type` literally: `minor`\nallows only additive changes even on a 0.x crate, and the first run with\nthe declaration still reported \"semver requires new major version\". Its\nname for the breaking axis is `major`; on 0.x that is the minor version\nbump release-please makes. Pass `major` for a declared break.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-22T13:56:35+02:00",
          "tree_id": "b32546a0df53ca3ad8b776d9b0709a43638d85dd",
          "url": "https://github.com/matyushkin/djvu-rs/commit/7944c8a231e66f7b963892abef646a6bb5b4784e"
        },
        "date": 1790079547556,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 98000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 4871000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 30773000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 28796000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78ea42fef0dd73e9d964ac55ab15d7de13f159d8",
          "message": "chore(main): release 0.34.0 (#819)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-22T15:02:52+02:00",
          "tree_id": "e680a3bfa700fa2c5b74f52974150a9319fb4df2",
          "url": "https://github.com/matyushkin/djvu-rs/commit/78ea42fef0dd73e9d964ac55ab15d7de13f159d8"
        },
        "date": 1790083690754,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8392000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49765000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47806000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "027279fe1a87649f15461abbc3d4f1c84659d169",
          "message": "feat(optimizer): target-size search (#814) (#825)\n\nWith `--preset archival --max-ssim-loss L --target-size N` the optimizer\nnow bisects one loss ceiling in (0, L], shared by every layer of the\ndocument, for the least loss whose output fits in N bytes. The floor stays\nthe outer bound: a target the floor selection cannot reach is reported as\nunreachable and the floor selection is kept, `target_met = false`. A\ntarget that FREE cleanup alone meets re-encodes nothing and says so.\n\nThe size of each candidate is predicted exactly by a dry emission with\nplaceholder payloads of the chosen chunk lengths, so the search does no\ncodec work beyond the probes it needs; background probes are memoised per\nslice count, the mask is probed once, and `optimize` reuses the chunks the\nplan held for the final selection.\n\nThe plan-phase walk still reports one event per component; the search\nitself reports none and polls the cancel hook before each layer at each\nstep. Warnings and reasons print the floor as given (0.02, not the f32\nwidened to f64).\n\nTests: target met with the least loss (more slices, higher SSIM than at\nthe floor, output exactly as planned), unreachable target, target met by\ncleanup alone, target at the input size, a two-page bundle under one\nceiling, JSON fields, cancellation inside the search, CLI `--target-size`\nwith `--max-ssim-loss`. Docs: `docs/optimizer.md` section, README example,\nCLI help. No public shape change; no PERF_EXPERIMENTS entry (feature work).\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-22T15:40:25+02:00",
          "tree_id": "73d491425ecfefba954571ee45598157806eafeb",
          "url": "https://github.com/matyushkin/djvu-rs/commit/027279fe1a87649f15461abbc3d4f1c84659d169"
        },
        "date": 1790086063648,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 166000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8257999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49668000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47603000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ffba964b3a031e7949806f091a02a4e66f444051",
          "message": "chore(main): release 0.35.0 (#826)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-23T01:31:08+02:00",
          "tree_id": "300c67ef569e29a0fbd24616c50003d66d968b1b",
          "url": "https://github.com/matyushkin/djvu-rs/commit/ffba964b3a031e7949806f091a02a4e66f444051"
        },
        "date": 1790121399100,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 165000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8271000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49537000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47878000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f04a0df109702ab3c321d6515076c129bc4783c",
          "message": "docs(plans): mark the 2026-07 plan complete, link deferred work to issues (#816)\n\nAll eight rows of plans/README.md are done on main as of v0.33.0; the\ntable said seven were still \"ready\". Record the status audit, point the\n\"rejected\" findings at their new issues (#811-#815), and drop the comment\nin src/wasm.rs that referenced a tests/wasm_browser.rs file that no\nlonger exists (plan row 08).\n\nClaude-Session: https://claude.ai/code/session_01UgV74uCBri3keS11wBLCNo",
          "timestamp": "2026-09-23T02:33:18+02:00",
          "tree_id": "1e081a282bfdf958d0fa2113c81c3cb60bcbf8e9",
          "url": "https://github.com/matyushkin/djvu-rs/commit/2f04a0df109702ab3c321d6515076c129bc4783c"
        },
        "date": 1790125221076,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 142000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7275000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 46110000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 43933000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d2d049618d02d6ed46ace017dd9c948f9ccf80da",
          "message": "fix(render): match DjVuLibre's native BG/FG44 upscale (#831) (#834)\n\n* fix(render): match DjVuLibre's native BG/FG44 upscale (#831)\n\nAt page size a reduced BG44 or FG44 was enlarged with #279's\ncentre-aligned bilinear mapping, counted from the top. DjVuLibre counts\nrows from the bottom and uses GPixmapScaler's coordinate table, so every\npage whose height is not a multiple of the reduction was shifted.\n\nPort the exact rules for renders at page size only:\n- compute_red: the red in 1..=12 with ceil(page/red) == plane.\n- BG: prepare_coord(1, red) coordinates, rows from the bottom, vertical\n  pass rounded to 8 bits, then horizontal, both lo + ((up-lo)f + 8) >> 4.\n- FG44: the whole cell (x/red, y_from_bottom/red), as GPixmap::stencil.\n- The column table and bg_rows_needed (banded path) follow them.\nDown-scaled and zoomed renders keep the #279 mapping.\n\nAll 360 native fixture pages are now bit-exact against ddjvu at\ntolerance 0 (before, at tolerance 4: colorbook 53/62 pages over the\ngate, czech 52/85, history 2/3, carte 1/1). The conformance corpus\ngrows to all 62 colorbook pages plus history.\n\nThe per-pixel background step is a free #[inline(always)] function: as\na closure it was left out of line and cost 32-39 % on native renders.\nBenches vs main: native -0.2..-2.9 %, downscale within 1.3 %,\npalette_native_cached +4.5 % (12x background).\n\nCloses #831\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* perf(render): expand the bilinear pixel loop once per BgRow variant (#831)\n\nCI's same-runner benchmark re-check flagged the zoom path:\nrender_page/dpi/144..600 was 9-19 % slower. The per-pixel match on the\nthree-way BgRow enum sat in the hottest loop, and LLVM did not unswitch it.\n\nThe pixel loop is now a local macro_rules! expanded once per variant. Each\ncopy calls its own sampler (bg_scaled_pixel / bg_blend_pixel) directly.\n\nCriterion vs main: zoom within +-0.7 %; native renders 13-21 % faster\n(color_native_cached -15.2 %, bilevel_native_cached -18.9 %,\npalette_native_cached -13.0 %); downscale within +-1 %. All 360 fixture\npages are still bit-exact vs ddjvu at tolerance 0.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-24T17:04:23+02:00",
          "tree_id": "68b0e8352dec460698e7aeb36d24ba100b110f28",
          "url": "https://github.com/matyushkin/djvu-rs/commit/d2d049618d02d6ed46ace017dd9c948f9ccf80da"
        },
        "date": 1790263824352,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8185000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49210000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47588000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "709d46891d1741c9c342470e99e4edf5463a3e87",
          "message": "chore: clear clippy across the workspace with all features (#835)\n\n`cargo clippy --workspace --all-targets --all-features -D warnings` failed,\nalthough the CI Lint job (root crate, default features) passed:\n\n- djvu-iw44 test: a deliberate reversed range 7..6 (reversed_empty_ranges);\n  allowed locally, with a comment.\n- default_streaming_window: min(4).max(1) -> clamp(1, 4).\n- ocr_neural test: unwrap_err() needs Debug on CandleBackend, which it does\n  not implement (a compile error under the ocr-neural feature); use let-else.\n- examples jb2_same_size_a2 / jb2_crosssize_b1probe: collapsible if-let\n  (let chains) and field assignment after Default::default().\n\nNo behaviour change.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-24T17:35:36+02:00",
          "tree_id": "2870ed0171fe8b9ca7a178692a7a6f1c87816a31",
          "url": "https://github.com/matyushkin/djvu-rs/commit/709d46891d1741c9c342470e99e4edf5463a3e87"
        },
        "date": 1790265654819,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8167000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49434000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47397000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1bada9faffb7069a1e7aa0973846de615c70ee0b",
          "message": "chore(main): release 0.35.1 (#829)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T17:44:42+02:00",
          "tree_id": "7d198f162cac4b6df7b357fc4a9a757449545967",
          "url": "https://github.com/matyushkin/djvu-rs/commit/1bada9faffb7069a1e7aa0973846de615c70ee0b"
        },
        "date": 1790266947847,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 93000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 4615000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 28043000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 27039000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25f74c059ab22f5a7edf8dec622cb071b998077a",
          "message": "fix(dirm): read the shared annotation like DjVuLibre (#833) (#837)\n\nDIRM flag 3 marks the document's shared annotation. The reader folded it\ninto plain includes, so component_directory() showed `I` where\n`djvused ls` shows `A`, and a bundled rewrite saved it back as flag 0.\n\n- Decode flag 3 as DirmComponentKind::SharedAnno; encode it back as 3.\n  It still maps to the public ComponentKind::Shared (no API break).\n- component_directory() lists it as `A`.\n- metadata() falls back to the (metadata ...) block of the shared\n  annotation when METa/METz is absent. This is the only source\n  `djvused print-meta` reads. Bundled, indirect and component-resolver\n  parses keep its ANTa/ANTz chunks.\n- Semantic gate: collapse thumbnail rows into one trailing\n  `T <thumbnails>` like `djvused ls`, and decode octal escapes in\n  print-meta values.\n- Add czech.djvu (85 pages) and carte.djvu (1) to the conformance\n  corpus.\n\nCloses #833\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-25T00:26:42+02:00",
          "tree_id": "ee1992b24b219d7a7e23659f48a78ca26649d781",
          "url": "https://github.com/matyushkin/djvu-rs/commit/25f74c059ab22f5a7edf8dec622cb071b998077a"
        },
        "date": 1790290286600,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8180999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49180000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47351000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8237174c26afb29cbacf76176194af8c37c0ccf",
          "message": "fix(text): decode sibling zones against the previous sibling, write version 1 (#839)\n\nTXTa/TXTz zone boxes and text offsets of a sibling are delta-encoded against\nthe previous sibling's own decoded box and span (DjVuLibre\nDjVuTXT::Zone::decode). The decoder used a different reference, so words\nafter the first in a line got wrong boxes and text on files written by\nDjVuLibre (for example carte.djvu). The encoder mirrored the same rule, so\nour own files round-tripped but other readers decoded them wrongly.\n\n- Decoder: keep each child's decoded context and use it for the next sibling.\n- Encoder: use the same rule; search a zone's text from the end of the\n  previous sibling, so repeated words keep their own offsets.\n- Encoder: write text layer version 1. DjVuLibre rejects version 0\n  (\"Text version unexpected\").\n\nFiles that older djvu-rs versions wrote carry version 0 and the old sibling\noffsets; re-save the text layer to fix them.\n\nConformance: text_hierarchy is now fail-closed. It compares the zone tree\nand leaf-zone text without trailing DjVu separators, as djvused print-txt\nprints it. The text-hierarchy-observational accepted difference is removed.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-25T00:45:04+02:00",
          "tree_id": "43d1a956fdea0d22a4627d8e757a1197543ad150",
          "url": "https://github.com/matyushkin/djvu-rs/commit/a8237174c26afb29cbacf76176194af8c37c0ccf"
        },
        "date": 1790291808991,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 165000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8253000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 50028000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 48543000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6387a790de995837b8506e8cbad91d96a76dd26e",
          "message": "fix(mut): update the DIRM size table when a bundled edit resizes a component (#840)\n\nDjVuLibre reads a bundled component by its DIRM offset and by the 24-bit\nsize in the DIRM metadata. The document mutator recomputed only the\noffsets and kept the metadata verbatim, so any edit that grew or shrank a\npage left a stale size. djvused and ddjvu then failed with \"Unexpected End\nOf File\" (carte, czech, colorbook, DjVu3Spec_bundled after set_metadata).\n\n- djvu-iff: add framed_size(), the FORM header plus declared length without\n  the pad byte. All 13 bundled fixtures record exactly this value.\n- DirmPayload::update_sizes() rewrites the table and re-encodes the BZZ\n  metadata only when a known size changed. An all-zero table (sizes\n  unknown) and a matching table stay byte-identical.\n- recompute_dirm_offsets() updates sizes first, then offsets: a re-encoded\n  table can change the DIRM length and so every later offset.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-25T01:00:30+02:00",
          "tree_id": "e5d2adff740780239dc38e6deb1472c533158a71",
          "url": "https://github.com/matyushkin/djvu-rs/commit/6387a790de995837b8506e8cbad91d96a76dd26e"
        },
        "date": 1790293240663,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 124000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6780000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 42000000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40355000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b0a2d55204bfc71a417269d9c95a28677e5c405",
          "message": "fix(djvm): keep component ids, INCL targets and DIRM types in merge and split (#841)\n\nmerge() flagged every non-DJVI FORM as a page and renamed every component\nto d{doc}p{n}.djvu without touching INCL chunks. On czech.djvu (thumbnails,\nshared dictionaries, shared annotation) the result had 97 pages instead of\n86, and DjVuLibre could not decode any page: \"id_to_file(shared_anno.iff)\ndid not create any file\".\n\n- merge: keep each component's DIRM id. Rename only an id that an earlier\n  document already uses (d{doc}_{id}) and rewrite that document's INCL\n  chunks to match.\n- merge: drop thumbnails; they map to pages by position, which a merge does\n  not keep.\n- merge: keep the first shared annotation (DIRM flag 3, document metadata);\n  later ones become includes, so their pages keep their annotations.\n- split: keep the shared annotation type instead of turning it into a\n  plain include, so the document metadata survives.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-25T01:37:27+02:00",
          "tree_id": "87388d9cb6844f3588cd6b4b9fc9951a203cc981",
          "url": "https://github.com/matyushkin/djvu-rs/commit/7b0a2d55204bfc71a417269d9c95a28677e5c405"
        },
        "date": 1790294742456,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8193000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49314000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47392000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3f5f8195dfdc892b623a81904b8bc0197f1ca43a",
          "message": "chore(main): release 0.35.2 (#838)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-25T01:52:51+02:00",
          "tree_id": "8f7a17a6776dc8d922294f4bf493a2c1ad7dfec1",
          "url": "https://github.com/matyushkin/djvu-rs/commit/3f5f8195dfdc892b623a81904b8bc0197f1ca43a"
        },
        "date": 1790296098470,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 110000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5543000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35774000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 34115000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c0e3efbdc42456cd2dfd80cb8d662246957b4521",
          "message": "feat(annotation)!: keep every annotation form DjVuLibre writes (#843)\n\nA parse + encode round trip of an ANTa/ANTz chunk lost or corrupted data\nthat DjVuLibre reads:\n\n- `(zoom d150)` failed to parse and dropped the whole annotation; the\n  encoder wrote the non-standard `(zoom 150)`.\n- `(url \"href\" \"target\")` became an empty url.\n- Border options were written as `(border xor)` instead of `(xor)`.\n- Colors were written in lower case; unknown top-level forms\n  (`metadata`, `align`, `xmp`, ...) and unknown maparea options\n  (`opacity`, `width`, `arrow`, ...) were dropped.\n\nThe model now round-trips them: `MapArea` gains `target` and `extra`\n(unmodeled options as raw S-expression text), `Annotation` gains `extra`\n(unmodeled top-level forms), zoom accepts the `d` prefix, and the encoder\nwrites DjVuLibre syntax. Legacy `(border <keyword>)` input still parses.\n\nBREAKING CHANGE: `MapArea` has new public fields `target` and `extra`, and\n`Annotation` has a new public field `extra`; struct literals must set them.\n`Border::style` now holds the DjVuLibre option without parentheses (for\nexample `xor`, `border #FF0000`, `shadow_in 4`) and is encoded as\n`(<style>)`.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-25T11:02:23Z",
          "tree_id": "2c8cbf65068c8a9ac5531a060c9c38bc02e4d4b1",
          "url": "https://github.com/matyushkin/djvu-rs/commit/c0e3efbdc42456cd2dfd80cb8d662246957b4521"
        },
        "date": 1790335698764,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 142000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7209000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45071000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 43026000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "523454fa49f71839cee8240c22b86a9f110c0869",
          "message": "fix(djvm): treat legacy FORM:BM44/PM44 image files as pages (#845)\n\nDjVuLibre reads a legacy FORM:BM44/PM44 IW44 image file as a one-page\ndocument, and `djvm -c` bundles it as a page component. djvu-rs only\nread it as a standalone file; every writer counted FORM:DJVU alone:\n\n- `djvm::merge` skipped it and failed with \"no pages to merge\".\n- `djvm::split` reported \"document has 0 pages\".\n- `DjVuDocumentMut::page_mut` returned the misleading\n  `IndirectDjvmUnsupported`, and inside a bundle its page index skipped\n  legacy pages, so it disagreed with the reader's page index.\n- The DIRM offset rewrite in `DjVuDocumentMut` skipped a legacy component,\n  so an edit to an earlier page left its offset stale.\n- The reader rejected a bundle with a legacy page component.\n\nOne helper, `djvm::is_page_form`, now defines a page (DJVU, BM44, PM44)\nfor merge, split, the component graph, the mutable document, and the\neager, lazy, indirect and async readers. `page_mut` on a legacy page\nreturns the new `MutError::LegacyIw44Page`: it has no INFO, text layer or\nannotations to edit.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-25T11:28:35Z",
          "tree_id": "81dfa33217b13d3f8057c8e892c6da2eebee0610",
          "url": "https://github.com/matyushkin/djvu-rs/commit/523454fa49f71839cee8240c22b86a9f110c0869"
        },
        "date": 1790337292518,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8234999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49359000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47320000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "633d0679913bf758b93db3812b3654c36f81d80d",
          "message": "chore(main): release 0.36.0 (#844)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-25T15:01:39+02:00",
          "tree_id": "30d1d75c0133a7f0549bb233caf8a555d9b18577",
          "url": "https://github.com/matyushkin/djvu-rs/commit/633d0679913bf758b93db3812b3654c36f81d80d"
        },
        "date": 1790342732969,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 125000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6773000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 42273000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40667000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2af3b341d83f98a74178c13284c8b21fb526df59",
          "message": "feat(py): edit annotations, text layers, metadata and bookmarks (#851)\n\nA new `Editor` class opens a document for editing and exposes the\nDjVuDocumentMut setters to Python. Values are plain dicts and lists in\nthe serde shape of the Rust models (via pythonize), so a caller reads\na value, changes it and writes it back:\n\n- metadata / set_metadata / remove_metadata\n- bookmarks / set_bookmarks\n- page_annotations / set_page_annotations / remove_page_annotations\n- page_text_layer / set_page_text_layer / remove_page_text_layer\n- modified, document(), to_bytes(), save(path)\n\nThe getters show unsaved changes. Read-only `Document.metadata()`,\n`Document.bookmarks()`, `Page.annotations()` and `Page.text_layer()`\nreturn the same shapes. A wrong dict raises ValueError and leaves the\ndocument unchanged; a new `EditError` covers edits the file cannot take.\n\n`save` goes through the new `DocumentEditor::commit_bytes`, the commit\nstep of `apply_to_path` on its own: validate, then atomically replace\nthe destination, which may be the file that was opened.\n\nThe serde models now accept partial input: `DjVuMetadata` and\n`Annotation` default missing fields, as do `MapArea.url`,\n`MapArea.description`, `TextZone.children` and `DjVuBookmark.children`.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-27T00:06:24Z",
          "tree_id": "14a9da9a875479ddd5b2a91188e15273141e1716",
          "url": "https://github.com/matyushkin/djvu-rs/commit/2af3b341d83f98a74178c13284c8b21fb526df59"
        },
        "date": 1790469105207,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 134000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6920000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 41888000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40183000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0b1a92b32d03fc240062048177bd2b831b0ecbc",
          "message": "fix(mut): keep NAVM directly after DIRM when writing metadata (#850)\n\nDjVuLibre reads a bundle's bookmarks only from the chunk that\nimmediately follows DIRM. `set_metadata` inserted the document-level\nMETz right after DIRM, so after any metadata edit `djvused\nprint-outline` showed no bookmarks, including the original ones.\n\n`set_metadata` now inserts METz after a NAVM that follows DIRM, and\nboth `set_metadata` and `set_bookmarks` move a misplaced NAVM back\nnext to DIRM, which repairs files written by earlier versions.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-27T00:07:15Z",
          "tree_id": "080f0c125e2501f81c5799ffc168508e5e65f8ce",
          "url": "https://github.com/matyushkin/djvu-rs/commit/e0b1a92b32d03fc240062048177bd2b831b0ecbc"
        },
        "date": 1790470611157,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8276999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49548000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47707000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4f8f76112f327301e9308979baf558e9ac4bb5fb",
          "message": "chore(main): release 0.37.0 (#852)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-27T02:41:48+02:00",
          "tree_id": "c2db06a12fb102cf864189ab632d76d63ac48b4e",
          "url": "https://github.com/matyushkin/djvu-rs/commit/4f8f76112f327301e9308979baf558e9ac4bb5fb"
        },
        "date": 1790472112459,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 165000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8244000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49079000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47262000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e751a912d6220ebefb47d488c23c64ecc9d50da",
          "message": "feat(mut)!: write metadata where DjVuLibre reads it (#853)\n\nDjVuLibre ignores METa/METz chunks: `djvused print-meta` and ddjvuapi\nsaw nothing that djvu-rs wrote. Metadata now goes into the\n`(metadata ...)` block of an ANTz annotation chunk:\n\n- a bundled document writes the shared annotation component, adding it\n  (DIRM entry, FORM:DJVI, an INCL in every page) on first use, as\n  `djvused set-meta` does;\n- a single-page document and `PageMut::set_metadata` write the page ANTz;\n- `PageEncoder::with_metadata` emits ANTz instead of METz.\n\nOther annotations in the chunk are kept, root METa/METz are dropped, and\nreplacing or removing page annotations keeps the metadata block. Legacy\nMETa/METz are still read.\n\nBREAKING CHANGE: `DjVuDocumentMut::set_metadata`/`remove_metadata` and\n`PageMut::set_metadata`/`remove_metadata` now return\n`Result<(), MutError>`. They fail when the existing annotation chunk does\nnot parse (new `MutError::Annotation`), for an indirect DJVM, or for a\nlegacy BM44/PM44 root.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-27T12:55:45Z",
          "tree_id": "233c07bd3f76b83f4f90ff76d8cfabffd2b3eded",
          "url": "https://github.com/matyushkin/djvu-rs/commit/7e751a912d6220ebefb47d488c23c64ecc9d50da"
        },
        "date": 1790515267484,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8294000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49869000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47779000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "af7a850331da1b07c2cf34f4f2259f277644e69a",
          "message": "feat(async): lazy loading for indirect DJVM documents (#856)\n\nLazyIndirectDocument::from_index reads an indirect index; page_async\nfetches a page through an AsyncComponentResolver only when requested.\nShared DJVI dictionaries resolve once, on first use, and serve every\npage that includes them. Thumbnails are never resolved.\n\nA resolver failure returns AsyncLazyError::Resolve and is not cached,\nso a later call retries. A component of the wrong FORM type returns\nDocError::ComponentKindMismatch. A closure returning a future\nimplements the resolver; the document is Send + Sync when it is.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-27T13:34:37Z",
          "tree_id": "c861dd26e5fd1209f6fbf0a2182ca63e4a1b2095",
          "url": "https://github.com/matyushkin/djvu-rs/commit/af7a850331da1b07c2cf34f4f2259f277644e69a"
        },
        "date": 1790517583352,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8177000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49555000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47384000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74a72da5b506b71912f131c88bd4eccbcf13d7c2",
          "message": "feat(djvm): write indirect indexes with shared components (#857)\n\n`create_indirect_with_components` builds an indirect DJVM index from\nnamed component files. The FORM type decides each DIRM kind (page,\nshared DJVI, thumbnail), and the size table holds each component's\nreal size. A DJVI with annotations and no Djbz that every page\nincludes is marked as the shared annotation component, so DjVuLibre\nreads document metadata from it. Duplicate names, unknown FORM types\nand page INCLs without a shared target are rejected.\n\nDjVuLibre (djvudump, djvused ls, print-meta, ddjvu) accepts the\noutput; split books render byte-identically to the bundled originals.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-27T13:55:28Z",
          "tree_id": "86d8dab0a66f88af3bed64f803b97fc3815c8c81",
          "url": "https://github.com/matyushkin/djvu-rs/commit/74a72da5b506b71912f131c88bd4eccbcf13d7c2"
        },
        "date": 1790519135373,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8161000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49534000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47350000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75e6d4bf411df63028a3e53f7fdfee6036b9a4a4",
          "message": "feat(jb2): lossless dictionary encoding with center-aligned refinement (#858)\n\nPageEncoder Lossless wrote direct record-3 tiles with no symbol\ndictionary, which put it at up to 2.1x cjb2. New encode_jb2_lossless\ncodes the page with the dictionary plus record-4 refinements scored\nunder the decoder's center alignment, keeps direct tiles when they are\nsmaller, and falls back to them over the decoder's limits.\n\nScorecard vs cjb2 3.5.29: cable 2.100x -> 1.011x, Chinese cookbook\n2.090x -> 0.985x, map atlas 0.952x (tiles kept); ddjvu pixel-exact.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-27T14:29:08Z",
          "tree_id": "01c700b246bd519c7afcc67ec81fba591c8bcf55",
          "url": "https://github.com/matyushkin/djvu-rs/commit/75e6d4bf411df63028a3e53f7fdfee6036b9a4a4"
        },
        "date": 1790520852772,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 165000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8230000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49998000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47693000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b166f05e8c3a00874cca336519fdd6eb4c412da0",
          "message": "feat(jb2): aligned refinement in bundles, colour masks and chunk_encode (#859)\n\nCenter-aligned record-4 refinement (#858) ran only on the single-page\nLossless path. Every JB2 write path now uses it:\n\n- bilevel DJVM bundle pages: new encode_jb2_lossless_with_shared, which\n  also refines against shared Djbz symbols and keeps direct tiles when\n  smaller;\n- colour Quality/Archival masks and the layered bundle: new\n  encode_jb2_dict_with_blits_refined / encode_jb2_dict_with_symbols_refined\n  with AlignedRefine::LOSSLESS (blit order unchanged, so FGbz stays valid);\n- chunk_encode::Jb2Chunk: encode_jb2_lossless.\n\nThe existing encode_jb2_dict* functions stay byte-identical.\n\nFix: both decoders align a refinement on the reference's content box, so a\ncaller-supplied shared symbol with blank borders is no longer used as a\nrefinement reference.\n\nBundle Djbz+Sjbz -1.8..-19.9 % on six corpora; colour Quality whole files\n-1.8..-19.4 %, map atlas +0.4 %.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-27T23:57:16Z",
          "tree_id": "6e4f0f40a02d9ff0908e2c91e68202a5610274a2",
          "url": "https://github.com/matyushkin/djvu-rs/commit/b166f05e8c3a00874cca336519fdd6eb4c412da0"
        },
        "date": 1790554975344,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8226000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49631000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47484000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab3164ae8ddc72d4deb174a03c6caf810bada59b",
          "message": "ci: run async unit tests and Python stubtest (#861)\n\n- Test (stable) and `make check` now test with `cli,tiff,async`. This\n  adds the 34 djvu_async / export_async unit tests (lazy indirect\n  loading, async export sinks) to a required gate; no required job ran\n  them before.\n- The djvu-py job runs mypy stubtest against the built module, so\n  `djvu_rs.pyi` cannot drift from the bindings.\n- Fix the export_async tests under `async` without `pdf`: import\n  `DjVuDocument` directly and gate the PDF-only imports. Add\n  `async_djvm_failing_sink_returns_sink_error`, which also keeps the\n  failing-writer fixture used without `pdf`.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-28T19:01:26+02:00",
          "tree_id": "1745e6fb5d47018db2287b19f8b0d54e4de51b15",
          "url": "https://github.com/matyushkin/djvu-rs/commit/ab3164ae8ddc72d4deb174a03c6caf810bada59b"
        },
        "date": 1790616396537,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8209000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49296000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 46991000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "658d56fa0b504135867d6ee620c27d24b2de05a7",
          "message": "feat(wasm): lazy indirect DJVM documents in the browser (#862)\n\nAdd `WasmLazyIndirectDocument` to the `wasm-lazy` API. `open(index, resolve)`\nreads the DIRM of an indirect index file and fetches nothing else. Each page\nrequest calls the JS `resolve(name, kind)` callback for that page file and,\nonce, for every shared dictionary its pages include (via\n`LazyIndirectDocument`). The callback resolves to the file bytes, or to\n`null` for a missing file; failures are not cached.\n\nThe page render helper is now a module-level function shared by both lazy\ndocument types. README, the wasm README, and the feature matrix drop the\n\"lazy indirect is Rust-only\" limitation.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-28T17:24:01Z",
          "tree_id": "cbb7e8311fe7f29b3762b767dfebdcee56c3bfb6",
          "url": "https://github.com/matyushkin/djvu-rs/commit/658d56fa0b504135867d6ee620c27d24b2de05a7"
        },
        "date": 1790617987359,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 122000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6092000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 36223000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 34059000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25d3e8a47f89b9d8946e67e647f9a5bca69c4968",
          "message": "fix: clear wasm32 clippy drop_non_drop lints (#863)\n\nOn wasm32-unknown-unknown `std::fs::File` has no `Drop` impl, so\n`drop(file)` trips clippy's `drop_non_drop`. Close the handles without an\nexplicit `drop` call: assign `None` to the spool's file, and leave the\nfreshly created temp file unbound. Behaviour on native targets is\nunchanged: each handle still closes before the file is removed or its\npath is returned.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-28T17:45:46Z",
          "tree_id": "66f55980508f82434c2fc36d94655a9571c2f702",
          "url": "https://github.com/matyushkin/djvu-rs/commit/25d3e8a47f89b9d8946e67e647f9a5bca69c4968"
        },
        "date": 1790619429517,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 125000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6738000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 41742000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40020000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c0488fb67eccb3fd7bd35a3d5a48b632ffee515",
          "message": "refactor: one page assembler for the DJVM catalog (#865)\n\nEvery sync loader now builds pages through one catalog assembler\n(src/djvu_document/assembly.rs). Only the component source differs:\nbundled bytes, a name resolver, or a typed resolver. The async loaders\nshare the same INCL policy.\n\nFixes found on the way:\n- Document::from_bytes read only the first INCL, so czech.djvu lost its\n  shared dictionary on all 85 pages.\n- parse_with_resolver / parse_from_dir gave indirect pages no shared\n  dictionary.\n- The typed component resolver rejected BM44/PM44 page components.\n- validate and optimizer counted only FORM:DJVU pages.\n- INCL names are now stripped of trailing NUL and whitespace everywhere.\n- LazyDocument no longer swallows a read error on an INCL target and\n  caches the page without its dictionary; components without a Djbz\n  are cached as \"no dictionary\" instead of re-read for every page.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-29T01:11:38Z",
          "tree_id": "0b301f79ce79ab96dd0e13bc85133c8ca77ce521",
          "url": "https://github.com/matyushkin/djvu-rs/commit/1c0488fb67eccb3fd7bd35a3d5a48b632ffee515"
        },
        "date": 1790645813448,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 146000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7936000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51328000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49321000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "70d393e6446a80004e5f2b0cc77be75bea8b4840",
          "message": "fix!: one render size for rotated pages (#866)\n\nAdd a crate-internal `render_size` module. `RenderSize` turns a request\nin display space (DPI, scale, fit width/height/box, exact size) into the\nnative buffer size of `RenderOptions` and the display size of the\nreturned pixmap, with one rounding and clamping policy.\n\nEvery render entry point, exporter, and binding now asks it instead of\nre-deriving `page.width() * scale`:\n\n- `Page::render`, `render_to_size`, `size_at_dpi`: a quarter-turned page\n  rendered squashed and in the wrong orientation; it now comes out at\n  its display size with the right pixels.\n- `RenderOptions::fit_to_*`: `width`/`height` are native, so the pixmap\n  has the requested display size.\n- PDF: the raster stays in native orientation next to the masks, text,\n  and links, and the page gets `/Rotate`. Before, a rotated colour page\n  embedded a rotated raster at the native size.\n- TIFF (colour) and EPUB: the encoder gets the display size of the\n  rotated pixmap instead of the native size.\n- EPUB overlays: text and link rects follow the page rotation. Text\n  rects are top-left origin already; they are no longer flipped\n  vertically.\n- hOCR/ALTO at a DPI: the page box matches the rotated text zones.\n- wasm: `width_at`/`height_at`/`text_zones_json` use the display size;\n  `render_into_pixmap` rotates a rotated page.\n- CLI: the parallel `--all` PNG path honours `--rotate`.\n- Python: `render`, `render_coarse`, `render_progressive`, and the\n  `render_region` default size use the display size and the 0-DPI clamp.\n- `render_pages_parallel` and the foreign render options clamp a 0-DPI\n  page.\n\nKnown limitation (README): bilevel and CCITT G4 TIFF still write the\nmask in native orientation.\n\nBREAKING CHANGE: on a page with a 90° or 270° INFO rotation,\n`RenderOptions::fit_to_width/height/box` set `width`/`height` in the\nnative orientation (sides swapped against the requested display size),\n`Page::size_at_dpi` and the wasm `width_at`/`height_at` return the\ndisplay size, and PDF pages carry `/Rotate`. Upright pages are\nunchanged.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-29T01:53:41Z",
          "tree_id": "12771b52a763087af64e06bea461a4c15ead28dc",
          "url": "https://github.com/matyushkin/djvu-rs/commit/70d393e6446a80004e5f2b0cc77be75bea8b4840"
        },
        "date": 1790648146945,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 98000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 4949000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 30315000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 28463000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e3201d5b30c7e1eec5ad34423d3969a08d17b4a",
          "message": "fix: one whole-pixmap rule for streaming and the tile cache (#867)\n\n`RenderOptions::whole_pixmap_reason` is now the single answer to \"does\nthis render need a whole pixmap before its output is final\": the\nanti-aliasing halving, Lanczos-3 at a scaled size, or a non-identity\ncombined INFO + user rotation. `can_stream` and `render_streaming` both\nask it, and `lanczos_rescales` is the one Lanczos-3 test shared with the\npost-pass and the tile cache.\n\nFixes:\n\n- The tile cache never served the wasm viewer. `foreign::render_opts_for_dpi`\n  is permissive, and `render_region_tiled` sent every permissive request\n  to an uncached region render. Strict and permissive requests now share\n  tiles: layers decode before any tile lookup, so a strict request on a\n  damaged page still fails, and on an intact page both modes composite\n  the same tiles.\n- Rotated requests bypassed the tile cache too. Tiles stay in native\n  orientation; the assembled region turns once, as in `render_region`.\n- `can_stream` rejected any INFO rotation, while `render_streaming`\n  accepted a user rotation that cancels it. `can_stream` now uses the\n  combined rotation, so the PDF exporter (which cancels the INFO\n  rotation since #866) streams rotated pages instead of buffering them.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-29T07:47:51Z",
          "tree_id": "ab9a5248bc486d9add1133abec756bf13a915762",
          "url": "https://github.com/matyushkin/djvu-rs/commit/0e3201d5b30c7e1eec5ad34423d3969a08d17b4a"
        },
        "date": 1790669726417,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 143000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7245000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 46547000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 44040000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "737bc7cc1e15b3530fd6a51e51d5946d27adee49",
          "message": "fix: bilevel TIFF pages render as they display (#868)\n\nBoth bilevel TIFF writers now read one `display_mask`: the page mask\nfrom `DjVuPage::extract_mask`, turned to the display orientation and\nsized to the page. The Deflate writer expands it with the inverted LUT\n`mask_to_gray8`.\n\nFixes in the Deflate (default) bilevel mode:\n\n- Colours were inverted. The strip is `Gray8`, which the `tiff` crate\n  tags BlackIsZero, but mask pixels were written as 255, so text came\n  out white on black. Black is now 0 and white 255.\n- Pages whose JB2 stream uses a shared dictionary (`Djbz` in an\n  included `DJVI`) failed with \"stream requires shared dict\": the\n  writer looked only for an inline dictionary.\n- Pages with an MMR (`Smmr`) mask were exported blank.\n\nIn both Deflate and G4 modes:\n\n- The page rotation is honoured (was a README limitation).\n- A mask smaller than the page keeps its pixels; before, G4 wrote a\n  blank page and Deflate read past the mask.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-29T08:24:54Z",
          "tree_id": "8094b6ab13693a87b9c776ba0a8550b6c15f5b38",
          "url": "https://github.com/matyushkin/djvu-rs/commit/737bc7cc1e15b3530fd6a51e51d5946d27adee49"
        },
        "date": 1790671848008,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 137000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7137000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40987000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 39489000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2160b1ef59f794ebe4a96925d88db3769a3515c5",
          "message": "fix!: page regions in display coordinates on rotated pages (#869)\n\nPage::render_region took its full size in display space (after the INFO\nrotation) but its region rectangle in native space. On a rotated page a\nviewer had to rotate its viewport by hand.\n\nThe region is now in display space too: it is the matching crop of\nrender_to_size(full_w, full_h). Pixels outside the page are white.\n\nThe display-to-native rectangle mapping now lives in one place,\ndjvu_render::native_rect. TileLayout uses the same function.\n\nBREAKING CHANGE: on pages with a non-zero INFO rotation, the (x, y, w, h)\narguments of Page::render_region (and Python Page.render_region) address\nthe rotated page, not the unrotated one. Upright pages are unchanged.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-29T08:33:27Z",
          "tree_id": "2dc9bdea2ad14fb115d324ad7455371971ec0bfe",
          "url": "https://github.com/matyushkin/djvu-rs/commit/2160b1ef59f794ebe4a96925d88db3769a3515c5"
        },
        "date": 1790673399234,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 160000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8764000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53307000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 50973000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6da938daaf9c74f54902f88a7c1c6c8d0ee5afc9",
          "message": "fix!: one page-export loop and error policy for every exporter (#870)\n\nPDF, EPUB, CBZ and TIFF each had a sequential and a parallel page loop,\nwith the batching, cancellation and progress rules copied into each. The\ncopies had drifted:\n\n- PDF replaced a page that failed to render with a blank page and\n  reported success. Its own docs promised an error.\n- Parallel TIFF built every page before writing any, with no memory bound.\n\nexport_common::export_pages now owns the loop: build pages (in bounded\nrayon batches with the `parallel` feature), emit them in page order,\nreport progress, poll cancellation. A page that fails to build fails the\nexport. Each exporter passes only its build and emit steps. The G4 TIFF\nwriter uses it for both passes.\n\nBREAKING CHANGE: PDF export of a document with a page that cannot be\nrendered now returns an error instead of writing a blank page.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-29T09:11:10Z",
          "tree_id": "23834b8bb288bd22cf9c2d68d4d00c0e6e9fbf85",
          "url": "https://github.com/matyushkin/djvu-rs/commit/6da938daaf9c74f54902f88a7c1c6c8d0ee5afc9"
        },
        "date": 1790675036459,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 143000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7280000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45894000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 43922000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4dd12c09afc0bb07b9cde0ecf23e7ed5fbca55f",
          "message": "refactor!: one DIRM component table for every bundle writer (#871)\n\nEvery DJVM writer now builds its directory from `DirmComponent` values\nand `DirmComponentKind`, not from raw flag bytes and parallel vectors.\n\n- `DirmComponentKind::from_flag` / `flag` are the only flag<->kind map.\n- `DirmPayload::build_bundled` and `build_indirect` take `&[DirmComponent]`;\n  `insert_component` takes a kind.\n- `merge`, `split`, `remove_pages`, `dedup_shared_components`,\n  `to_indirect`, `create_indirect*`, `djvu_mut` and both encoders share\n  one `Bundle` parser and one `build_djvm(Vec<BundlePart>)` writer.\n- `DjvmStreamWriter::add_component` keeps only the low 6 bits of the flag.\n  Before, a caller's 0x80/0x40 bit made readers take the next id as a\n  name or title and shifted every later component.\n\nMemory: bundle writers peak at 2.01x the output instead of 4.51x.\n`iff::partial_emit_with_offsets` reserved 8 bytes for a 12-byte prologue,\nso every emit reallocated; parts are now dropped once spooled and the\nspool is reserved exactly. Guard: tests/djvm_peak_memory.rs.\nSee PERF_EXPERIMENTS.md DJVM_BUNDLE_PEAK.\n\nBREAKING CHANGE: `DjvmError::ComponentDescriptorCountMismatch` is removed;\nno writer can produce it any more. `DjvmStreamWriter::add_component` now\nignores the name (0x80) and title (0x40) bits and writes unknown component\ntypes as shared (0).\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-29T10:28:15Z",
          "tree_id": "eab76baf4126c7ee9d2dc0a7aa8dbe4f8b630aa1",
          "url": "https://github.com/matyushkin/djvu-rs/commit/f4dd12c09afc0bb07b9cde0ecf23e7ed5fbca55f"
        },
        "date": 1790679161303,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 123000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6197000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 37328000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35242000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bda7813b0eafdb2bd85ac0c9119efc6476a06b0c",
          "message": "fix!: one render pipeline behind every render entry point (#872)\n\nEvery render entry point repeated the same steps: check the size, build\nthe gamma table, pick the IW44 subsample, decode the layers, choose the\nmask plane, composite the bands, then (for whole pages) anti-alias,\nrescale with Lanczos-3, and rotate. The copies had drifted apart:\n\n- Lanczos-3 on an INFO-rotated page rotated the native canvas twice\n  (render_pixmap, render_progressive): mean pixel difference to the\n  bilinear render was 48-58 instead of 0.6.\n- Lanczos-3 in render_region re-rendered the region rectangle at native\n  scale, so a region was not a crop of the page.\n- Below a quarter of the native size a strict render reads only the\n  first BG44 chunk; a permissive one read all of them. The tile cache\n  shares tiles across both modes, so a cached region depended on which\n  mode filled the cache first.\n- render_into silently skipped anti-aliasing, Lanczos-3 and rotation.\n- Anti-aliasing never reached progressive frames, the ProgressiveDecoder\n  or render_coarse.\n\nNow one module does it. `Composite::decode(page, opts, detail)` turns the\noptions into the decoded layers for a canvas at one `Detail` (full,\nthe first n BG44 chunks, or coarse). It composites any window into a\nbuffer, a pixmap or a row sink, and `page_pixmap` finishes a whole page\nin one order: anti-aliasing, Lanczos-3 (a native-size canvas at the same\ndetail, rescaled), rotation. render_pixmap, render_into, render_streaming,\nrender_region, the tile cache, render_coarse, render_progressive and the\nProgressiveDecoder are adapters over it. render_rows, MaskPlane,\nresolve_sub4_mask, apply_lanczos_postpass and the recursive Lanczos\nre-render are gone.\n\nA hash dump of every entry point over 16 fixtures x 4 scales x 7 option\nsets (5280 cases) against main differs only in the cases listed above.\n\nThe docs no longer claim that the last progressive frame always equals\nrender_pixmap: below a quarter of the native size render_pixmap reads\nonly the first BG44 chunk and a quarter-resolution mask.\n\nBREAKING CHANGE: render_into / render_into_with_limits / DjVuPage::render_into\nreturn RenderError::UnsupportedOption for options that need a whole\npixmap (anti-aliasing, Lanczos-3 at a scaled size, or a combined\nINFO + user rotation), as render_streaming does, instead of writing an\nunrotated, unfiltered buffer. Check RenderOptions::can_stream or use\nrender_pixmap. The image-crate DjVuDecoder now decodes in display\norientation: its default size and with_size are after the INFO rotation.\nAnti-aliasing now halves progressive frames, ProgressiveDecoder frames\nand render_coarse output, and render_coarse applies Lanczos-3.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-29T11:39:54Z",
          "tree_id": "deeb408caa0347a5ff7e4af3db08a5750717bc1d",
          "url": "https://github.com/matyushkin/djvu-rs/commit/bda7813b0eafdb2bd85ac0c9119efc6476a06b0c"
        },
        "date": 1790683501542,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8170000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 48941000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45472000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c79c5eee9807e1a7cdf007cb2a20bb662ea62fc8",
          "message": "perf: keep the bilinear row loop out of composite_into (#873)\n\n#872 moved every render through one pipeline. The compositor now has\nfewer call sites, and the compiler inlined composite_rows_bilinear_one\ninto composite_into. The inlined loop compiled to slower code:\nnative-size renders ran 11-14% slower and 144-600 dpi renders 8% slower\nthan before #872, although the work is the same.\n\nMark composite_rows_bilinear_one #[inline(never)]. Native-size renders\nreturn to the pre-#872 speed (-1.5..+1.7%). The #872 gains at small\nscales stay (72 dpi -41%, colorbook -29%): they come from the inlined\narea-average row, which keeps its #[inline].\n\nNumbers and the rejected variants: COMPOSITE_BILINEAR_NOINLINE in\nPERF_EXPERIMENTS.md.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-29T19:01:18Z",
          "tree_id": "6cdeffb50e1a0f3415d099bba5196fef6357c743",
          "url": "https://github.com/matyushkin/djvu-rs/commit/c79c5eee9807e1a7cdf007cb2a20bb662ea62fc8"
        },
        "date": 1790710007167,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 162000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8378000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49423000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47352000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c496fea8af60785ecdf2f53fcd28287e66b43d68",
          "message": "fix: parallel exports report the first failing page (#874)\n\nexport_pages promises the first error in page order. With the parallel\nfeature it collected each batch with rayon's Result collect, which\nreturns whichever error it meets first in time. When pages 5 and 12\nboth failed, the export could report page 12, and it emitted none of\nthe batch's pages before the failed one. The serial build reported\npage 5 after emitting pages 0-4.\n\nCollect the batch results first, then emit in page order up to the\nfirst error. Both builds now report the same page and write the same\npages before it. The test that caught this failed 7 runs out of 8.\n\nThe same pattern gave a nondeterministic error in the wasm batch\nrender and in the CLI OCR command; both now take the first error in\npage order.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-29T19:34:24Z",
          "tree_id": "d6e8e0a1c1680f24ef80699a89afe6f3cdd8c69d",
          "url": "https://github.com/matyushkin/djvu-rs/commit/c496fea8af60785ecdf2f53fcd28287e66b43d68"
        },
        "date": 1790711838525,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 108000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5236000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35476000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 32991000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b58d9ad26f60be4efb4fde6dd3df0c5fff3e6341",
          "message": "fix!: region renders honor anti-aliasing and Lanczos-3 (#875)\n\nrender_region promised a crop of the full render, but with opts.aa it\nignored the anti-aliasing: it composited the region of the full-size\ncanvas, not of the halved page render_pixmap returns. The progressive\nregion render (the tile API's quality steps) also ignored aa and\nrefused Lanczos-3.\n\nComposite::region now crops the page exactly as page_pixmap builds it:\nfrom the Lanczos-3 canvas, or from the doubled canvas window averaged\n2x2 under anti-aliasing, or composited directly. The progressive region\nrender uses it and no longer refuses Lanczos-3. The tile cache falls\nback to render_region under aa, as it does for Lanczos-3, and the\ndisplay-space region path uses the halved page size.\n\nTests check every mode (odd sizes, a 1x1 page, rotation, Lanczos-3 with\nand without aa, first and last progressive step) against a crop of the\nwhole-page render, including regions across and outside the page edge.\n\nBREAKING CHANGE: render_region with opts.aa now returns a crop of the\nanti-aliased page, which is opts.width/2 x opts.height/2; the region\naddresses that halved page. Before, it returned an unsmoothed crop of\nthe full-size canvas.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-29T20:08:59Z",
          "tree_id": "7f686bab9bab64bbd216586b0eab32ccf742c5ad",
          "url": "https://github.com/matyushkin/djvu-rs/commit/b58d9ad26f60be4efb4fde6dd3df0c5fff3e6341"
        },
        "date": 1790714043013,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8340000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49515000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47611000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3226302e43ddf074b9caf492e314b20df7d6203f",
          "message": "chore(main): release 0.38.0 (#854)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-30T01:38:52+02:00",
          "tree_id": "e29a98d387540c9c4925ce3cb80fcd0af3bad5ec",
          "url": "https://github.com/matyushkin/djvu-rs/commit/3226302e43ddf074b9caf492e314b20df7d6203f"
        },
        "date": 1790726670703,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49663000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47511000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cbbaa79044d37a7bdfe0b15d539f6fc63f697614",
          "message": "fix: Lanczos-3 fallback no longer halves an anti-aliased render (#877)\n\nLanczos-3 at a scaled size ignores `aa`: the output keeps the requested\nsize. When the native composite behind Lanczos-3 failed (over the\noutput limit, or a decode error), the render fell back to the bilinear\ncanvas and then applied `aa`, so the output was half the size. The\noutput size depended on an internal failure, not on the options.\n\nOne rule, `aa_halves`, now decides the halving from the options alone.\n`page_pixmap`, `region` and `unrotated_size` all use it. The `aa` field\ndocs state the rule.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-30T01:39:29Z",
          "tree_id": "f798056b47840914cf4e725c931c531b99b89b78",
          "url": "https://github.com/matyushkin/djvu-rs/commit/cbbaa79044d37a7bdfe0b15d539f6fc63f697614"
        },
        "date": 1790733837104,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 121000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6050000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35910000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 38029000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce1d80c3c108b3198908b711ac3261349632d941",
          "message": "chore(main): release 0.38.1 (#878)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-30T04:06:00+02:00",
          "tree_id": "d3c7f84659d361b974a44f17ccfde35abe4379e1",
          "url": "https://github.com/matyushkin/djvu-rs/commit/ce1d80c3c108b3198908b711ac3261349632d941"
        },
        "date": 1790735587977,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 169000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8697000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53101000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49597000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0784912f0a37365336da6b9f411b737658ef1dac",
          "message": "feat: tiles support anti-aliasing and Lanczos-3 (#879)\n\nTileLayout no longer rejects `aa` or Lanczos-3 options. The grid now covers\nthe page that render_pixmap returns, so an anti-aliased grid covers the\nhalved page, and assembled tiles match render_pixmap byte for byte for\nevery option.\n\n- The composited-tile cache keys tiles by canvas size, aa and Lanczos, so\n  tiles of different modes never mix.\n- An anti-aliased tile is the matching crop of the halved page.\n- A Lanczos-3 tile is a crop of the whole rescaled page. The first miss\n  rescales the page once and caches every tile of it when the page fits\n  the per-page tile budget; otherwise each tile falls back to its own\n  crop.\n- invalidate_tile_region widens the dropped area by the Lanczos kernel\n  reach, so neighbour tiles that read the changed pixels are dropped too.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-30T03:10:58Z",
          "tree_id": "5443e2364baa730f375af0fc552f2b7db414fc64",
          "url": "https://github.com/matyushkin/djvu-rs/commit/0784912f0a37365336da6b9f411b737658ef1dac"
        },
        "date": 1790739305861,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 125000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6734000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 41502000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 39908000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9dd1774ac4cdb2478768675e7ed85f1ab0b4620",
          "message": "feat: one RenderRequest for every render (#881)\n\nAdd `djvu_render::RenderRequest`, one request type that gathers every\nrender choice the `render_*` functions spread over their names:\n\n- the page size and look (`RenderOptions`);\n- an optional region, in display space: the exact crop of the whole page;\n- the quality: full, a progressive step, or a coarse preview (`Quality`);\n- per-render resource limits;\n- a `CancelToken`;\n- the composited-tile cache for regions.\n\nThree methods pick the output: `pixmap` (plus `pixmap_with_report`),\n`write_rgba` into a caller's buffer, and `rows` into a row sink.\n\n`render_pixmap`, `render_pixmap_with_limits`, `render_pixmap_with_report`,\n`render_into`, `render_into_with_limits`, `render_streaming` and\n`render_coarse` now delegate to it, as do `Page::render_region` and\n`djvu_tile::render_tile_with`. Two crate-internal region functions are\ngone. `djvu_tile::TileCancelToken` is now an alias of the shared\n`CancelToken`. `RenderError` gains `Cancelled` and `NoBackground`.\n\nThe old functions stay; deprecating them is a later step, after the\ninternal callers move to the request.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-30T04:18:13Z",
          "tree_id": "326f3cd727947bf6d5cd06ca8b24d1c3e594043c",
          "url": "https://github.com/matyushkin/djvu-rs/commit/f9dd1774ac4cdb2478768675e7ed85f1ab0b4620"
        },
        "date": 1790743267261,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 106000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5183000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 30844000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 28795000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "86ea96af1501d8bb448fdd9235603a21b8082f23",
          "message": "feat: deprecate the render_* variants in favour of RenderRequest (#882)\n\n`render_pixmap` stays as the shorthand for a plain whole-page render.\nThe other variants are deprecated, and each note names the\n`RenderRequest` call that replaces it:\n\n- render_into, render_into_with_limits -> write_rgba\n- render_pixmap_with_limits, render_pixmap_with_report -> limits / pixmap_with_report\n- render_streaming -> rows\n- render_coarse -> quality(Quality::Coarse)\n- render_progressive, render_progressive_step -> quality(Quality::Step(n))\n- render_region, render_region_tiled -> region(r) / cached(true)\n\nThey keep working. A future breaking release removes them.\n\nAll library callers now use RenderRequest: the Page methods,\nDjVuPage::render_into, TIFF export, the async progressive stream, the\nwasm bindings, and the tile renderers (render_tile and render_tile_cached\nnow go through render_tile_with). Tests of the old functions stay,\nunder #[allow(deprecated)].\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-30T10:27:17Z",
          "tree_id": "eaa2e577c531c528ff13f0274680088a1ce36051",
          "url": "https://github.com/matyushkin/djvu-rs/commit/86ea96af1501d8bb448fdd9235603a21b8082f23"
        },
        "date": 1790765541168,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8369999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49817000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47328000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "86af32aa247051a522680893a62eea4846c996f6",
          "message": "chore(main): release 0.39.0 (#880)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-30T19:03:45+02:00",
          "tree_id": "57598a1b197c6182d19a38cb4177079d29c000d6",
          "url": "https://github.com/matyushkin/djvu-rs/commit/86af32aa247051a522680893a62eea4846c996f6"
        },
        "date": 1790789360044,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8185000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49605000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 48105000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9bcead1420b6dc794ae9736bcb20f9d7312eea9c",
          "message": "chore: benches and examples render through RenderRequest (#883)\n\nThe render and viewer benches and the mask_aa_crops example now call\nRenderRequest instead of the deprecated render_* functions. Benchmark\nnames stay the same, so the recorded history continues.\n\nmask_aa_crops takes its crop window from the unrotated mask, and a\nRenderRequest region is in display coordinates. It now refuses a rotated\npage instead of cropping the wrong place.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-30T20:35:07Z",
          "tree_id": "dbd3106b538271c73b25e6ecffcebbc3826240d6",
          "url": "https://github.com/matyushkin/djvu-rs/commit/9bcead1420b6dc794ae9736bcb20f9d7312eea9c"
        },
        "date": 1790802199826,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 161000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 9134000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53740000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51592000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d122a360b7aae14eb939d1c145cbd8bcd43a8cfc",
          "message": "feat: one render call in the Python and wasm bindings (#884)\n\nPython: Page.render(dpi, *, size, region, quality) covers the full page,\na region (tile-cached), a progressive step (quality=n) and a coarse\npreview (quality=\"coarse\"). render_region, render_coarse and\nrender_progressive still work and now raise a DeprecationWarning.\n\nBrowser (wasm): a new WasmRenderRequest (a DPI, plus set_region,\nset_step, set_coarse) goes to WasmPage.render_request, which writes into\na reused WasmPixmap. render_coarse, render_progressive,\nrender_into_pixmap and render_progressive_into_pixmap are marked\n@deprecated in their JSDoc and now route through the same path.\n\nRust: the high-level Page gets options_for_size and render_request, so\nit runs any RenderRequest.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-30T21:24:21Z",
          "tree_id": "c12e87063d478109c2cdf07c018603e91ef3060c",
          "url": "https://github.com/matyushkin/djvu-rs/commit/d122a360b7aae14eb939d1c145cbd8bcd43a8cfc"
        },
        "date": 1790804848646,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 100000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5169000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 30878000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 29209000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9573c89e9f59a40aa1c5c894b9718378c1840d0",
          "message": "docs: fix every broken intra-doc link and gate rustdoc in CI (#886)\n\n`cargo doc -D warnings` failed on 111 errors. Most came from modules\nthat have both an outer doc on `pub mod x;` in lib.rs and an inner `//!`\ndoc: rustdoc then resolves the inner links from the crate root, so\n`[`budget`]` inside render_cache found nothing. Those links now carry\ntheir full `crate::module::item` path. Links to private items became\nplain code text; a few wrong targets were corrected\n(`RenderError::UnsupportedOption`, `crate::ocr::OcrError`,\n`crate::iff::Chunk`).\n\nThe workspace crates (djvu-iff, djvu-iw44, djvu-zp, djvu-pixmap) get the\nsame treatment.\n\nThe Lint job and scripts/check.sh now run rustdoc with -D warnings over\nevery docs.rs feature except ocr-tesseract (needs the system library)\nand wasm-threads (nightly only). Lint timeout goes to 20 minutes.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-09-30T22:22:44Z",
          "tree_id": "588b6cbb7f5304e6c937237c8207329484668bab",
          "url": "https://github.com/matyushkin/djvu-rs/commit/c9573c89e9f59a40aa1c5c894b9718378c1840d0"
        },
        "date": 1790808529660,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8722000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 52777000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 50876000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9b6da38752653843901fdc8e52afe01708f6457f",
          "message": "chore(main): release 0.40.0 (#885)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-01T01:10:34+02:00",
          "tree_id": "4c1b3f2a34cc03413d6159e6f40df5b929d600b7",
          "url": "https://github.com/matyushkin/djvu-rs/commit/9b6da38752653843901fdc8e52afe01708f6457f"
        },
        "date": 1790811382044,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 125000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6780000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 41826000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40166000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1dfbbaba36fb4c29d21969c7a1b1571df84892b8",
          "message": "perf: a Lanczos-3 region filters only its own window (#887)\n\nA Lanczos-3 region (any size other than native) composited the whole\npage at native resolution, rescaled all of it, then cropped. Each output\npixel reads a fixed span of source pixels, so a window of the output\nneeds only a window of the source.\n\n- `scale_lanczos3_window` rescales one output window from the native\n  source window it reads. It sums the same taps with the same weights in\n  the same order, so the result is byte-identical to a crop of the whole\n  rescale. `scale_lanczos3` now calls it with the full window.\n- `Composite::region` and the tile cache use it. The tile cache filters\n  the block of tiles a request covers instead of the whole page.\n- The pixel-limit check still uses the full native size, so the fallback\n  rule does not change.\n\nNumbers (load-noisy machine, alternating A/B, minimums):\n- 2x viewport region, watchmaker: 359 ms -> 3 ms\n- cold six-step pan: 2128 ms -> 48 ms\n- whole-page grid of cached tiles at 150 dpi: 4151 ms -> 123 ms\n- big_scanned_page 2x region: pixel-limit error -> 49 ms\n- whole-page Lanczos: unchanged\n\nRecorded as LANCZOS_REGION_WINDOW in PERF_EXPERIMENTS.md.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-01T10:02:42Z",
          "tree_id": "6f7203ee8b0c5c7d6648c1029ccda422f0d7ccc7",
          "url": "https://github.com/matyushkin/djvu-rs/commit/1dfbbaba36fb4c29d21969c7a1b1571df84892b8"
        },
        "date": 1790850483492,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8259000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49461000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47429000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e9095cecde542eecd8ad9da1e1ebf50aad0a651",
          "message": "perf: a banded background decodes only the columns a tile reads (#890)\n\n* perf: a banded background decodes only the columns a tile reads\n\nOn a page whose background is banded (#811), every tile miss decoded\nfull-width background bands: a quarter-scale Lanczos-3 tile on\nbig_scanned_page spent 69 of its ~88 ms in Iw44Image::rgb_rows.\n\n- djvu-iw44: PlaneDecoder::reconstruct_window (replaces reconstruct_band)\n  runs the inverse wavelet on a block-column window plus the 8-block\n  halo; new Iw44Image::rgb_window(rows, cols) returns a full-width\n  pixmap that is exact on `cols` (rgb_rows = rgb_window over all columns).\n- render: bg_cols_needed mirrors the compositor's column mapping,\n  truncated fx_step included; for_each_bg_band and the tiled region\n  path decode only those columns.\n\nMedian per cached 256-px tile on big_scanned_page: 1/4 Lanczos 88 -> 23 ms,\n1/2 Lanczos 57 -> 9.5 ms, 2x bilinear 26.5 -> 2.5 ms. Byte-identical.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH\n\n* docs: drop a redundant explicit link that Rust 1.99 rustdoc rejects\n\nRust 1.99 (2026-09-28) reports rustdoc::redundant_explicit_links for\n[`DjVuDocument`](crate::DjVuDocument) in export_async; with\nRUSTDOCFLAGS=-D warnings the Lint gate failed on main and on every PR.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-01T21:07:33Z",
          "tree_id": "42300772139a055c7cd6a86de8a39e09b397ea06",
          "url": "https://github.com/matyushkin/djvu-rs/commit/6e9095cecde542eecd8ad9da1e1ebf50aad0a651"
        },
        "date": 1790890522623,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 105,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 170927,
            "range": "± 856",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 253580,
            "range": "± 698",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 829102,
            "range": "± 3681",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 654426,
            "range": "± 1453",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1082656,
            "range": "± 18219",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2434,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10364155,
            "range": "± 46224",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3923996,
            "range": "± 15737",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2504425,
            "range": "± 9110",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 927710,
            "range": "± 5558",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 654093,
            "range": "± 4213",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 241255,
            "range": "± 713",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 8742029,
            "range": "± 22322",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 554559,
            "range": "± 1424",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2091766,
            "range": "± 163365",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 3061723,
            "range": "± 14383",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 39389293,
            "range": "± 195120",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 159827,
            "range": "± 1137",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 23874836,
            "range": "± 38805",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 8847492,
            "range": "± 28951",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2758941,
            "range": "± 9785",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 12943236,
            "range": "± 24470",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 6032444,
            "range": "± 32434",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 48323199,
            "range": "± 211872",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 606907871,
            "range": "± 551678",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 17200278,
            "range": "± 10507",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 883070353,
            "range": "± 1050939",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 15681654981,
            "range": "± 58280570",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 13198899,
            "range": "± 36672",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 9383853,
            "range": "± 258999",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 146846,
            "range": "± 875",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 774160,
            "range": "± 9833",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 2767866,
            "range": "± 11626",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 9880479,
            "range": "± 40909",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1066466,
            "range": "± 10667",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 8889757,
            "range": "± 21452",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 8891397,
            "range": "± 7957",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 7852910,
            "range": "± 70371",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 22681177,
            "range": "± 66182",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 53792121,
            "range": "± 370642",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 46020604,
            "range": "± 922206",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 3588362,
            "range": "± 14250",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 13741314,
            "range": "± 258416",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 46407034,
            "range": "± 735221",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 54268073,
            "range": "± 260110",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 51665147,
            "range": "± 75206",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 51539886,
            "range": "± 534814",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 4347322,
            "range": "± 23954",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4319982,
            "range": "± 6825",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 46688347,
            "range": "± 160974",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 43876341,
            "range": "± 41793",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 43730679,
            "range": "± 1043817",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 653891,
            "range": "± 1373",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4325778,
            "range": "± 9106",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 51702650,
            "range": "± 144479",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 43849486,
            "range": "± 35241",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 8810660,
            "range": "± 5404",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 23262809,
            "range": "± 23210",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 71298,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 44401980,
            "range": "± 182179",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 145672,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 147042,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 71240,
            "range": "± 206",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 71997,
            "range": "± 118",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 8817344,
            "range": "± 294124",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 8943215,
            "range": "± 66361",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 51670339,
            "range": "± 49891",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 53532522,
            "range": "± 53689",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 43909643,
            "range": "± 720432",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 45648583,
            "range": "± 47108",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 71952,
            "range": "± 231",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1025230,
            "range": "± 12196",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 18172271,
            "range": "± 201151",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 214673697,
            "range": "± 1579947",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1135947715,
            "range": "± 6228657",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1618350374,
            "range": "± 1353837",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1850556,
            "range": "± 24532",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 870,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 17414144,
            "range": "± 173806",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 6901254,
            "range": "± 407038",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 6465921,
            "range": "± 129003",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 4028802,
            "range": "± 8265",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 23653309,
            "range": "± 100672",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 14023,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 264035,
            "range": "± 13893",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 155577811,
            "range": "± 424832",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 13165841,
            "range": "± 35224",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 266937594,
            "range": "± 2487212",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2668102,
            "range": "± 12090",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 39040405,
            "range": "± 235302",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 3334319,
            "range": "± 7792",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 50466521,
            "range": "± 316750",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 55494913,
            "range": "± 1183426",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 51386412,
            "range": "± 328340",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 178051,
            "range": "± 743",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 12669493,
            "range": "± 94241",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8183000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49479000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47424000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab037bf508d2817bbf98632616cf9cf5868b9a51",
          "message": "refactor(render): split djvu_render.rs into a module per concern (#889) (#891)\n\nsrc/djvu_render.rs had grown to 11 021 lines: about 6 400 of code and\n4 600 of tests. It becomes the directory module src/djvu_render/ with one\nfile per concern:\n\n- options.rs: errors and RenderOptions\n- sampling.rs: gamma, bilinear, SIMD and area-average helpers\n- rotate.rs: page rotation\n- cache.rs: tile cache and per-page layer caches (std only)\n- layers.rs: layer decoding (mask, palette, background, JPEG)\n- composite.rs: the compositor\n- pipeline.rs: the Detail / Composite stages\n- request.rs: RenderRequest and the render_* entry points\n- progressive.rs: progressive rendering\n- tests/: the tests, split by the same concerns\n\nFormerly private items are pub(super): the same reach they had in the\nsingle file. The public API is unchanged (identical rustdoc item list)\nand the test count is the same (1847). The release profile uses fat LTO\nwith one codegen unit, so the layout does not affect the generated code.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-01T22:30:13Z",
          "tree_id": "bc027c1776afa0882fc9a534f0dec2e497d0ad72",
          "url": "https://github.com/matyushkin/djvu-rs/commit/ab037bf508d2817bbf98632616cf9cf5868b9a51"
        },
        "date": 1790895479896,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 188000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 10201000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 61894000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 59402000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48350409f7be25bed98cfc545d73d55acc9df11e",
          "message": "refactor(render): split the 537-line bilinear row function by path (#892)\n\nFollow-up of #889. composite_rows_bilinear_one held the 1:1 fast path,\nthe general 1:1 path and the zoom path in one 537-line body. It now only\ndispatches to native_row_bg_mask, native_row or zoom_row, with small\nshared helpers (row_page_y, mask_row_at, mask_row_blank,\nnative_row_blank, expand_mask_row, scaled_bg_row, blend_bg_row). The\npixel code is moved, not changed.\n\nzoom_row stays out of line: inlined, zoomed renders ran 2-4% slower.\nWith it out of line, nine of ten render benchmarks are equal or 1-2.7%\nfaster; render_page/dpi/144 is +3.0% (about 11 us, code layout).\nRecorded as COMPOSITE_BILINEAR_SPLIT.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-02T00:13:15Z",
          "tree_id": "6aa068d4a86a2381d7e2b8e03af6b8d893717291",
          "url": "https://github.com/matyushkin/djvu-rs/commit/48350409f7be25bed98cfc545d73d55acc9df11e"
        },
        "date": 1790901468347,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8167000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49359000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47191000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7c9535978b1f1241bb644006c7d44866b3a5caea",
          "message": "refactor: move the djvu_mut and djvu_encode tests into their own files (#893) (#895)\n\nBoth files were about half tests. Each becomes a directory module:\nsrc/djvu_mut/mod.rs + tests, src/djvu_encode/mod.rs + tests.rs. The code\nitself is unchanged.\n\nThe djvu_mut tests were 2077 lines, so their branch-coverage edge cases\nmove on into tests/edge_cases.rs. Test helpers the two files share are\npub(super). Doc links that pointed at the old files now point at mod.rs.\n\nCloses #893.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-02T14:16:32Z",
          "tree_id": "7ed753a7c990fbc0621bce8995efdca12729a984",
          "url": "https://github.com/matyushkin/djvu-rs/commit/7c9535978b1f1241bb644006c7d44866b3a5caea"
        },
        "date": 1790952116853,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 167000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8212000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49768000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47584000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "31ba333c84b87b92ea3ddcaeb56c78afa2a089e6",
          "message": "refactor(document): split djvu_document.rs into a module per concern (#893) (#894)\n\nThe 4470-line file becomes src/djvu_document/ with one file per concern:\ncomponent, error, bookmark (with the NAVM parser), page, document, mmap\n(gated whole on the mmap feature), parse, and tests. The existing\nassembly.rs stays as is.\n\nItems a sibling needs are pub(super): the same reach a private item had\nwhen the module was one file. The public rustdoc item list is identical\nto main; nextest still runs 1847 tests. Doc links that pointed at the\nold file now point at the new ones.\n\nPart of #893.\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-02T14:18:24Z",
          "tree_id": "74d4ce7829479d90af981ac9284ea9f506080748",
          "url": "https://github.com/matyushkin/djvu-rs/commit/31ba333c84b87b92ea3ddcaeb56c78afa2a089e6"
        },
        "date": 1790953601979,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8210000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49327000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47449000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d5ae8936cf6347ff8d694f702f095a6ff6d035f1",
          "message": "fix(deps): tract 0.23 for ocr-onnx; that feature now needs Rust 1.91 (#897)\n\ntract-onnx 0.22 pulled liquid -> anymap2, which RUSTSEC-2026-0319 marks\nunmaintained (#896 ignored it to unblock CI). tract 0.23 swaps liquid for\nminijinja, so the advisory and its deny.toml ignore line go away.\n\ntract 0.23 needs Rust 1.91. Only the experimental ocr-onnx feature pulls\nit, so the crate keeps MSRV 1.88 for every other feature; README and\ndocs/api-compatibility.md state the exception.\n\nAPI changes are two renames: SimplePlan<F, O, Graph> becomes\nArc<TypedRunnableModel>, and to_array_view becomes to_plain_array_view.\n\nThe model-gated OCR tests pass under 0.23.8 with the same metrics as\nunder 0.22.3 (CER/WER 0.000, line IoU 0.937 / 0.827).\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-02T15:44:02Z",
          "tree_id": "e7d7e5bc4a9e6e65ef0be36d3f3de4a8cf73d0b0",
          "url": "https://github.com/matyushkin/djvu-rs/commit/d5ae8936cf6347ff8d694f702f095a6ff6d035f1"
        },
        "date": 1790957092797,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 101000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5039000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 30562000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 28655000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "86e60771bfc9e9c46f2635d7906a06c7b27b5c4e",
          "message": "chore(main): release 0.40.1 (#888)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-03T00:55:53+02:00",
          "tree_id": "360eb6d6eb5f475ba39141cb0835be4937f079c7",
          "url": "https://github.com/matyushkin/djvu-rs/commit/86e60771bfc9e9c46f2635d7906a06c7b27b5c4e"
        },
        "date": 1790983142907,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 125000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6761000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 42025000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40448000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54fde7cfbc9a5125fed7bd2ec2d1df47a552ec4e",
          "message": "fix(bench): decode the large JB2 page with its shared dictionary (#906) (#908)\n\n`jb2_decode_large_600dpi` called `jb2::decode(&sjbz, None)` on a page that\nINCLs a shared Djbz, so every iteration returned `MissingSharedDict` at once\nand the bench timed ~2 µs of error handling.\n\nResolve page 0's INCL through the DIRM directory to its DJVI component,\ndecode that Djbz once outside the timed loop, and pass it to `decode`. The\npage now decodes for real (2649x4530, ~4.3 ms). The other two JB2 decode\nbenches assert once that their input decodes, and all three `black_box`\nthe result instead of discarding it.\n\nAlso silence clippy's `reversed_empty_ranges` on the djvu-iw44 test that\ndeliberately passes `2..1` to `rgb_window`; `cargo clippy -p djvu-iw44\n--all-targets -- -D warnings` failed on it.\n\nCloses #906\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-03T12:52:57Z",
          "tree_id": "2f9291f067cfe330ea082724bf7f69d5779981ae",
          "url": "https://github.com/matyushkin/djvu-rs/commit/54fde7cfbc9a5125fed7bd2ec2d1df47a552ec4e"
        },
        "date": 1791033421270,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 120000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6108000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 36891000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 34830000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26dce7d30951e780b47ff784d520f84a1eb7dcff",
          "message": "refactor(djvm): split src/djvm.rs into a module per concern (#907) (#910)\n\nsrc/djvm.rs had 2799 lines: five concerns plus ~1470 lines of tests.\nMove it to a directory module with no code change:\n\n- mod.rs       module docs, imports, DjvmError\n- stream.rs    DjvmStreamWriter, DjvmSpool and the spool storage\n- bundle.rs    Bundle, BundlePart, build_djvm, FORM helpers\n- edit.rs      remove_pages, dedup_shared_components and their types\n- indirect.rs  to_indirect, create_indirect*, IndirectDocument\n- merge.rs     merge, split\n- tests.rs     the former inline test module\n\nPrivate items a sibling needs are now pub(super), the same reach they\nhad when the module was one file. BundlePart and build_djvm keep their\npub(crate) path crate::djvm::*. The rustdoc item list matches main.\n\nCloses #907\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-03T13:53:53Z",
          "tree_id": "403414a840b4866884b5bf7771814a787d57800b",
          "url": "https://github.com/matyushkin/djvu-rs/commit/26dce7d30951e780b47ff784d520f84a1eb7dcff"
        },
        "date": 1791036890458,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 99000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 4959000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 30632000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 29157000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f17ce673609c236bf71e7824498700e4c1ed3904",
          "message": "refactor(pdf): split src/pdf.rs into a module per concern (#911) (#913)\n\nsrc/pdf.rs had 2626 lines: five concerns around the public entry points\nplus ~1300 lines of tests. Move it to a directory module with no code\nchange:\n\n- mod.rs      module docs, PdfError, PdfOptions, djvu_to_pdf* and the driver\n- writer.rs   low-level PDF syntax: object writer, stream builders, formatting\n- page.rs     per-page geometry, background image, links, page objects\n- mask.rs     JB2 foreground masks and per-colour stencil layers\n- text.rs     the invisible text layer\n- outline.rs  bookmarks as the PDF outline\n- tests.rs    the former inline test module\n\nPrivate items a sibling needs are now pub(super), the same reach they\nhad when the module was one file. The rustdoc item list matches main;\npdf_export_sequential is unchanged (+0.3%, noise).\n\nCloses #911\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-03T15:07:48Z",
          "tree_id": "67649a1f6756cdd81c619c1020e13662273cb4f8",
          "url": "https://github.com/matyushkin/djvu-rs/commit/f17ce673609c236bf71e7824498700e4c1ed3904"
        },
        "date": 1791041559342,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 162000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8734000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 53378000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51445000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "06d0e6bf424c788f4aba501502cbe1e1c7329b51",
          "message": "refactor(cli): split src/bin/djvu.rs into a module per subcommand group (#912) (#914)\n\nThe djvu CLI was one 2487-line file. Move it to src/bin/djvu/ with no\nbehavior change:\n\n- main.rs      clap definitions (Cli, Cmd, argument enums), main, run,\n               ValidateExit, shared open/page_idx helpers, tests\n- optimize.rs  optimize, plus the atomic output writers\n- merge.rs     merge, split\n- inspect.rs   info, inspect\n- validate.rs  validate, diff\n- render.rs    render (PNG, PDF, EPUB, CBZ)\n- ocr.rs       ocr and backend selection\n- text.rs      text\n- bzz.rs       bzz-encode, bzz-decode\n- encode.rs    encode\n\nItems a sibling needs are pub(super). The OCR feature gate moves from\neach function to the `mod ocr` declaration, so builds without an OCR\nbackend do not compile an empty module. The [[bin]] path in Cargo.toml\npoints at src/bin/djvu/main.rs. `djvu --help` and every subcommand's\n--help are byte-identical to main.\n\nCloses #912\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-03T16:14:45Z",
          "tree_id": "06274c0c53559f64d5c06d305517d14be6a5eb94",
          "url": "https://github.com/matyushkin/djvu-rs/commit/06d0e6bf424c788f4aba501502cbe1e1c7329b51"
        },
        "date": 1791045324358,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 101000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6106000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 30871000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 29394000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e640960476a3d1991c3179c3ee2565d66fd5881",
          "message": "fix(bench): make bzz_decode and the large IW44 benches measure real work (#915) (#916)\n\nA full local bench run, done to refresh the baselines, found three more\nbenches in benches/codecs.rs that did not measure what their names say:\n\n- bzz_decode fed DIRM minus one byte, which is not a BZZ stream, so every\n  iteration returned BlockSizeTooLarge at once (~64 ns). It now decodes\n  the NAVM chunk (BZZ from byte 0, ~2.9 us) and asserts that it decodes.\n  New bzz_decode_txtz decodes a real text layer (~21 us).\n- iw44_decode_large_all_chunks and iw44_to_rgb_large_page used\n  pathogenic_bacteria_1896.djvu, which has no BG44 on any of its 520\n  pages, so they always skipped. They now use war_1812.djvu page 0\n  (2753x4048, 4 BG44 chunks): ~25 ms and ~7.4 ms. A missing BG44 is now\n  an assert, not a silent skip.\n\nRefresh the \"Current Baselines\" table in EXPERIMENTS_INDEX.md: Rust 1.98,\n2026-10-03, with the June figures kept for comparison, and new rows for\nthe fixed benches and pdf_export_sequential.\n\nCloses #915\n\nClaude-Session: https://claude.ai/code/session_016MqxVUcsw3UbG8SefEzogH",
          "timestamp": "2026-10-03T18:34:26Z",
          "tree_id": "c8ab3812c2e6865f4d415c2c54132a7fc1355de9",
          "url": "https://github.com/matyushkin/djvu-rs/commit/3e640960476a3d1991c3179c3ee2565d66fd5881"
        },
        "date": 1791053765835,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode_txtz",
            "value": 15900,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_large_all_chunks",
            "value": 22008923,
            "range": "± 611835",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_large_page",
            "value": 6723038,
            "range": "± 188878",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 93000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 4627000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 28534000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 27219000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fa6a85825608e6419f393672e1d81294752e6d93",
          "message": "chore(main): release 0.40.2 (#909)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-04T00:46:40+02:00",
          "tree_id": "3128a9bc417e9dca398efad57e4c96330d1fdfa7",
          "url": "https://github.com/matyushkin/djvu-rs/commit/fa6a85825608e6419f393672e1d81294752e6d93"
        },
        "date": 1791068971482,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode_txtz",
            "value": 18467,
            "range": "± 303",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_large_all_chunks",
            "value": 24946890,
            "range": "± 183276",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_large_page",
            "value": 8126047,
            "range": "± 212578",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 106000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5261000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 34951000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 34298000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5863e2353b4d63f438c2854cc5cd31c0a85b793f",
          "message": "chore(build): keep only line tables in dev debug info (#918)\n\nFull debug info for 84 examples and 26 benches, kept across feature sets\nand versions, let a local target/ reach 290 GB and fill the disk\n(2026-10-04). Line tables keep file and line in panics and backtraces;\ndependencies get none. One clean dev build of tests and examples drops\nfrom 1.5 GB to 1.2 GB and from 29 s to 18 s. For a debugger session,\nset debug = true temporarily.\n\nClaude-Session: https://claude.ai/code/session_01GUJhvrq6GLQCYpMSn867dc",
          "timestamp": "2026-10-04T18:09:47Z",
          "tree_id": "f55afe347715d718e90e8042460e5263ac894066",
          "url": "https://github.com/matyushkin/djvu-rs/commit/5863e2353b4d63f438c2854cc5cd31c0a85b793f"
        },
        "date": 1791138891805,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode_txtz",
            "value": 27118,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_large_all_chunks",
            "value": 31141602,
            "range": "± 133360",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_large_page",
            "value": 11966113,
            "range": "± 113936",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 163000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8215999,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51622000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47432000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7481f34e69815ef727639cac99c4aa1c66739d6",
          "message": "chore(main): release 0.40.3 (#920)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-05T00:35:40+02:00",
          "tree_id": "3cee5539157d8011f85ee102ecfb4925bfd424b8",
          "url": "https://github.com/matyushkin/djvu-rs/commit/b7481f34e69815ef727639cac99c4aa1c66739d6"
        },
        "date": 1791154797734,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 167000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8195000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49344000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47417000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97615a6c7a5980304edc6f76b0def43d8b00af7c",
          "message": "chore(main): release 0.41.0 (#927)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-06T11:52:16+02:00",
          "tree_id": "49132ae6b63cff0f8d528e5c074eeba00ac3a4c4",
          "url": "https://github.com/matyushkin/djvu-rs/commit/97615a6c7a5980304edc6f76b0def43d8b00af7c"
        },
        "date": 1791281882714,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 153000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8162000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 46802000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 46545000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ef05f570f1316454c1284b74474e5bc6b4f63a7",
          "message": "docs: slim README to a task-first landing page (#942)\n\nREADME.md was ~1000 lines mixing quick start, a full CLI reference, a\nlibrary guide, format tables, and benchmark history. Shrink it to ~230\nlines (task table, install, quick start, CLI/Python/WASM essentials,\nlimitations, feature flags, performance summary, docs index) and move\nthe rest into dedicated pages:\n\n- docs/cli.md: full CLI reference and encoding profiles\n- docs/guide.md: export, async/lazy loading, render requests, tiles,\n  encoders, indirect DJVM, editing, OCR\n- docs/format-coverage.md: chunk-level coverage and no_std crates\n\nThe doc-sync gates follow the content: docs/guide.md examples compile as\ndoctests via a new GuideDoctests include, and the CLI subcommand/flag\nroll call now reads docs/cli.md. The feature-flag roll call stays on the\nREADME.\n\n\nClaude-Session: https://claude.ai/code/session_01LFtHdbTXrLBjrpz385g1h6\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-07T19:36:29+02:00",
          "tree_id": "5749818eb772715d422a94541d99409521880d0a",
          "url": "https://github.com/matyushkin/djvu-rs/commit/2ef05f570f1316454c1284b74474e5bc6b4f63a7"
        },
        "date": 1791396085655,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8279000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49775000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47579000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "52b2fc2612022ba19a09de6c3d5eb89efec8ebc5",
          "message": "chore(main): release 0.42.0 (#934)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-09T15:48:01+02:00",
          "tree_id": "2b8720a47b1a499698d54e34766e3e8e9684d1b5",
          "url": "https://github.com/matyushkin/djvu-rs/commit/52b2fc2612022ba19a09de6c3d5eb89efec8ebc5"
        },
        "date": 1791555067631,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 125000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6821000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 42045000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40369000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f7bc3cbc65e1b1acfb504c195bd140cdd0b6cf0",
          "message": "docs(npm): JS-accurate package description, keywords, text_zones_json doc (#948)\n\nThe npm package.json no longer inherits the crate's description and\nkeywords (encoder, pdf, converter), which the JS package does not ship.\nWasmPage::text_zones_json documents `undefined`, not `null`, for a page\nwithout a text layer.",
          "timestamp": "2026-10-12T11:05:47+02:00",
          "tree_id": "1bbac519e03b03f789b1929c86c4f5bad2ac92ff",
          "url": "https://github.com/matyushkin/djvu-rs/commit/2f7bc3cbc65e1b1acfb504c195bd140cdd0b6cf0"
        },
        "date": 1791797367516,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 125000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6860000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 41541000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 39731000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "208d9b259698755e3669bc6d1a65f10cde7e7aeb",
          "message": "feat(npm): ship THIRD_PARTY_NOTICES for crates linked into the .wasm (#950)\n\nThe npm package now includes THIRD_PARTY_NOTICES with the license text of\nevery crate statically linked into the .wasm, generated from the build's\nexact dependency graph (cargo tree + cargo-about). Related to #949.\n\nfix(deps): bump zip 2 -> 9; every zip 2.x release is yanked, so fresh\ndependency resolution failed for any feature set\n\nClaude-Session: https://claude.ai/code/session_01HPjSf5uBDjkCdyJRwfdgMt",
          "timestamp": "2026-10-16T14:13:56+02:00",
          "tree_id": "1483bf35df3ef06dc0e8554ee68de49c1cf45623",
          "url": "https://github.com/matyushkin/djvu-rs/commit/208d9b259698755e3669bc6d1a65f10cde7e7aeb"
        },
        "date": 1792154162795,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 2498,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_decode_txtz",
            "value": 17816,
            "range": "± 487",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 64062,
            "range": "± 2748",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 184192,
            "range": "± 2515",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 616927,
            "range": "± 26413",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 417239,
            "range": "± 29655",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 764825,
            "range": "± 30020",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 3060192,
            "range": "± 93073",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_large_all_chunks",
            "value": 24679413,
            "range": "± 1835818",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_large_page",
            "value": 6666663,
            "range": "± 265834",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 5836863,
            "range": "± 344222",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 2405450,
            "range": "± 165584",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 1438121,
            "range": "± 28434",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 585504,
            "range": "± 4942",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 385730,
            "range": "± 10731",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 156912,
            "range": "± 4993",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 4978139,
            "range": "± 238250",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 333978,
            "range": "± 6882",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 1243659,
            "range": "± 57871",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 1291361,
            "range": "± 36504",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 12737182,
            "range": "± 699555",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 43301,
            "range": "± 1405",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 2509344,
            "range": "± 53811",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 1244790,
            "range": "± 16461",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 1747784,
            "range": "± 44050",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 7336735,
            "range": "± 551553",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 3247790,
            "range": "± 92430",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 25585013,
            "range": "± 541158",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 327854965,
            "range": "± 9747286",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 7657805,
            "range": "± 237136",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 117231556,
            "range": "± 2898145",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 8275525664,
            "range": "± 67557724",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 4570299,
            "range": "± 91736",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 6222342,
            "range": "± 334092",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 84513,
            "range": "± 4172",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 438566,
            "range": "± 14153",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 1630378,
            "range": "± 58931",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 6009592,
            "range": "± 293275",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 765530,
            "range": "± 35845",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 5167467,
            "range": "± 119273",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 5224430,
            "range": "± 53284",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 40,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 5612570,
            "range": "± 24011",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 15381761,
            "range": "± 927578",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 36025484,
            "range": "± 754251",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 30827945,
            "range": "± 543837",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 2110209,
            "range": "± 23911",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 8099446,
            "range": "± 542656",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 30421167,
            "range": "± 1590237",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 36224418,
            "range": "± 925646",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 33302859,
            "range": "± 243363",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 33267864,
            "range": "± 844653",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3136219,
            "range": "± 91693",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 2738581,
            "range": "± 22193",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 30104500,
            "range": "± 527377",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 28106993,
            "range": "± 382311",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 27577546,
            "range": "± 169402",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 415081,
            "range": "± 2137",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 2725865,
            "range": "± 26388",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 33204960,
            "range": "± 1135388",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 27223431,
            "range": "± 613471",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 5162113,
            "range": "± 37385",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 14781206,
            "range": "± 699154",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 40709,
            "range": "± 968",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 29739688,
            "range": "± 797616",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 85773,
            "range": "± 798",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 87763,
            "range": "± 2424",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 42037,
            "range": "± 192",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 42828,
            "range": "± 406",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 5181812,
            "range": "± 34266",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 5185631,
            "range": "± 183639",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 33030725,
            "range": "± 668299",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 33866452,
            "range": "± 1064284",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 27991710,
            "range": "± 443544",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 28218037,
            "range": "± 147489",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 42615,
            "range": "± 637",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 582395,
            "range": "± 26505",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 11240337,
            "range": "± 736242",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 126806090,
            "range": "± 1367972",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 743308638,
            "range": "± 12854011",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1067334408,
            "range": "± 3275760",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 1577388,
            "range": "± 49786",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 254,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 13585312,
            "range": "± 305798",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 5422325,
            "range": "± 287637",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 5513408,
            "range": "± 116013",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3075024,
            "range": "± 48497",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 17847076,
            "range": "± 790685",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 11559,
            "range": "± 446",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 118617,
            "range": "± 5117",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 116932228,
            "range": "± 4384996",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 10604020,
            "range": "± 490286",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 213058076,
            "range": "± 4124120",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 1950353,
            "range": "± 46854",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 29629113,
            "range": "± 1059939",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 2281700,
            "range": "± 29011",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 32005076,
            "range": "± 2632200",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 34344036,
            "range": "± 420858",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 32395086,
            "range": "± 1876984",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 84669,
            "range": "± 1380",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 8087115,
            "range": "± 839703",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 102000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5141000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 31203000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 29904000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad6cd1b35eedb2f7ecc3fdbbdf4bf80ea5823cf9",
          "message": "chore(main): release 0.43.0 (#951)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-16T12:25:39Z",
          "tree_id": "643a54b35d7757774381266f1d829cb25fbc66d9",
          "url": "https://github.com/matyushkin/djvu-rs/commit/ad6cd1b35eedb2f7ecc3fdbbdf4bf80ea5823cf9"
        },
        "date": 1792155642091,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 164000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8260000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49560000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47733000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "437cff68997f591abdf556c1728f8c22093640c1",
          "message": "chore(main): release 0.44.0 (#954)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-31T20:48:09+02:00",
          "tree_id": "8631d80df3388c68a1b3d2d4d2e88f447e2183f9",
          "url": "https://github.com/matyushkin/djvu-rs/commit/437cff68997f591abdf556c1728f8c22093640c1"
        },
        "date": 1793474017703,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 3646,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_decode_txtz",
            "value": 25419,
            "range": "± 662",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 118721,
            "range": "± 877",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 201371,
            "range": "± 431",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 830189,
            "range": "± 4963",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 632796,
            "range": "± 27849",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 996410,
            "range": "± 99612",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 3668072,
            "range": "± 7027",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_large_all_chunks",
            "value": 31862779,
            "range": "± 112730",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_large_page",
            "value": 12605621,
            "range": "± 344132",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10159498,
            "range": "± 208422",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3538612,
            "range": "± 14124",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2291321,
            "range": "± 9190",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 911296,
            "range": "± 3517",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 588363,
            "range": "± 1426",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 221708,
            "range": "± 653",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9090147,
            "range": "± 209354",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 522010,
            "range": "± 1051",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2030528,
            "range": "± 53063",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 1875067,
            "range": "± 29086",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 20867197,
            "range": "± 123141",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 66193,
            "range": "± 205",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 3776844,
            "range": "± 64385",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 2068776,
            "range": "± 22975",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2548215,
            "range": "± 15132",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 11730798,
            "range": "± 169774",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 4878248,
            "range": "± 17633",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 39096242,
            "range": "± 282318",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 502913988,
            "range": "± 1754629",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 11586681,
            "range": "± 45051",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 196963344,
            "range": "± 1000097",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 13650326805,
            "range": "± 36989398",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 7437210,
            "range": "± 60355",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 9202247,
            "range": "± 164227",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 142500,
            "range": "± 635",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 641679,
            "range": "± 1699",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 2397431,
            "range": "± 4569",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 8864463,
            "range": "± 105354",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1063589,
            "range": "± 7137",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 9014020,
            "range": "± 65305",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 9021766,
            "range": "± 32777",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 6492660,
            "range": "± 5539",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 22674318,
            "range": "± 136543",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 63086680,
            "range": "± 278518",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 55234312,
            "range": "± 214050",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 3602561,
            "range": "± 14702",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 14278270,
            "range": "± 184448",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 55059928,
            "range": "± 148810",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 63104144,
            "range": "± 140725",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 48518499,
            "range": "± 464120",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 47914864,
            "range": "± 168440",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 3866779,
            "range": "± 3887",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4089990,
            "range": "± 28087",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 55202365,
            "range": "± 200587",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 40240884,
            "range": "± 130709",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 39937958,
            "range": "± 98498",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 621681,
            "range": "± 972",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4082726,
            "range": "± 7456",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 48311824,
            "range": "± 472034",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 40188594,
            "range": "± 80132",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 8982561,
            "range": "± 57507",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 24137341,
            "range": "± 52935",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 69113,
            "range": "± 314",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 41500465,
            "range": "± 97686",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 141062,
            "range": "± 585",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 142796,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 69118,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 69799,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 8888040,
            "range": "± 39539",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 9058256,
            "range": "± 25556",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 48187320,
            "range": "± 100684",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 50675767,
            "range": "± 121249",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 40218243,
            "range": "± 104246",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 42540196,
            "range": "± 76015",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 69720,
            "range": "± 168",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1308354,
            "range": "± 27757",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 19185447,
            "range": "± 78247",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 205919251,
            "range": "± 248803",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1061652757,
            "range": "± 2980843",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1504553506,
            "range": "± 1548470",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2701481,
            "range": "± 101315",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 462,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 36657893,
            "range": "± 302097",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 24893825,
            "range": "± 302529",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 25425050,
            "range": "± 370085",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 3660836,
            "range": "± 34584",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 25387154,
            "range": "± 320890",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 15066,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 292749,
            "range": "± 6045",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 135379923,
            "range": "± 201462",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 13672442,
            "range": "± 45710",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 288480380,
            "range": "± 1998711",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2764556,
            "range": "± 14259",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 40192771,
            "range": "± 354985",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 3481292,
            "range": "± 13675",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 47244589,
            "range": "± 145490",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 51061134,
            "range": "± 136406",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 47910371,
            "range": "± 133621",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 238202,
            "range": "± 2720",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 13984197,
            "range": "± 261173",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 144000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7505000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47214000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 44750000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b36c6f0387b928d946bf67648f255f4b2e7ec7c7",
          "message": "fix(bench): measure the encoder worker's own peak RSS on Linux (#955)\n\nThe encoder parity scorecard spawns a worker per encode and read its\npeak from RUSAGE_SELF.ru_maxrss. On Linux exec folds the old address\nspace's high-water mark into that counter, and posix_spawn (CLONE_VM)\nmakes the old address space the scorecard parent's. A case run after a\nlarge one therefore reported the parent's peak: goody two-shoes after\nwatchmaker showed 619,788 KiB instead of 135,596 KiB. The worker now\nreads VmHWM from /proc/self/status, which is per address space and\nreset on exec.\n\nAlso refresh the stale 2026-07-13 table in BENCHMARKS_RESULTS.md on\nv0.44.0 (the goody two-shoes 1.345x / 26 dB and the ~2.1x JB2 rows are\nlong closed), document the RSS method in docs/encoder-parity.md, and\ndrop a reference to a TODO in api-stability.yml that no longer exists.\n\nClaude-Session: https://claude.ai/code/session_013WxUSVo8X8xL7mvWSkKB85\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-10-31T22:08:40+02:00",
          "tree_id": "47f10c79efe2998b16006bd477bbef586f167565",
          "url": "https://github.com/matyushkin/djvu-rs/commit/b36c6f0387b928d946bf67648f255f4b2e7ec7c7"
        },
        "date": 1793478712261,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 126000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6780000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 43930000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 42348000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "24ea1d69be52dba9d3acbbe02e81a5cdac969695",
          "message": "fix(bench): honest native-render and AVX2 comparisons in the bench comments (#957)\n\n* fix(bench): compare native renders with libdjvulibre on a reused buffer\n\nThe PR bench comment showed watchmaker @ 300 dpi \"1.2x slower\" than\nlibdjvulibre. A profile and interleaved runs show the compositor is at\nparity: the C harness renders into one reused caller buffer, while\nrender_corpus_* calls render_pixmap, which allocates a fresh 33.6 MB\nRGBA pixmap per call. That is above glibc's 32 MiB mmap threshold, so\nevery call maps and page-faults it in again (watchmaker: render_pixmap\n77-88 ms, reused buffer 59-66 ms, C 56-67 ms, same session; glibc tuned\nto keep the pixmap on the heap brings render_pixmap to 61-70 ms).\n\n- djvulibre_compare.py: the two native rows use\n  render_native_stages/render_into_reuse_buffer, falling back to\n  render_corpus_* for older result directories; unit-tested in\n  scripts/test_djvulibre_compare.py, run by bench.yml.\n- render_pixmap rustdoc points repeated renders at\n  RenderRequest::write_rgba.\n- PERF_EXPERIMENTS.md / EXPERIMENTS_INDEX.md: RENDER_VS_DJVULIBRE_ALLOC.\n\nClaude-Session: https://claude.ai/code/session_013WxUSVo8X8xL7mvWSkKB85\n\n* fix(bench): stop the AVX2 validation comment dropping baseline rows\n\nOn this PR the x86-64-v3 validation comment showed no default-RUSTFLAGS\nnumbers and still recommended reverting #251/#252. Criterion had\nprinted a \"Failed to access file .../base/sample.json\" error into each\n`test NAME ...` line (state restored from the cache without base/), so\n`bench:` landed on the next line and the one-line parser matched\nnothing. The job's own log shows x86-64-v3 faster (jb2_decode -40%,\nmask_decode -30%, nothing slower).\n\n- Reset target/criterion before the baseline run as well.\n- Take `bench:` from the line after `test NAME ...`.\n- Give no verdict when a bench has a result on only one side.\n\nLogged as AVX2_VALIDATION_PARSER in PERF_EXPERIMENTS.md.\n\nClaude-Session: https://claude.ai/code/session_013WxUSVo8X8xL7mvWSkKB85\n\n* docs(perf): record CI's numbers for the reused-buffer DjVuLibre rows\n\nThe first CI run with the new comparison shows the allocation explains\nmost of the native gap but not all of it: watchmaker 1.44x -> 1.07x\n(43.84 vs 40.83 ms), cable 0.94x. Say so instead of \"at parity\", and\nlist the native-colour ~7% and colorbook @ 150 dpi 1.17x as open leads.\n\nClaude-Session: https://claude.ai/code/session_013WxUSVo8X8xL7mvWSkKB85\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-03T09:41:09+02:00",
          "tree_id": "f63080c24823d26f8610918ad9ce4a9fa90f10c9",
          "url": "https://github.com/matyushkin/djvu-rs/commit/24ea1d69be52dba9d3acbbe02e81a5cdac969695"
        },
        "date": 1793693040478,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 109000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6127000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40398000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 38500000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a3d5a31f3d54435bebbe4a500e209a65f7df9ce",
          "message": "perf(render): hoist row-invariant mask and background reads in area-average downscale (#959)\n\n* perf(render): hoist row-invariant mask and background reads in area-average downscale\n\nThe colour downscale loop looked up two row-invariant things per pixel:\nthe coarse-mask row for the mask_shift > 0 (max-pool) branch, through\nBitmap::get (y * stride, bounds-checked load, bit test), and the\nbackground row inside sample_area_avg_bounds's 1x1 fast path, through\nPlaneView::row (checked_mul + get). Together they were ~25% of\nrender_colorbook in a source-line profile. #438's blank-row\nshort-circuit also skipped the max-pool branch.\n\nFetch both rows once per output row, and let a blank coarse-mask row\nset mask_all_bg. Output is byte-identical: 1430 renders (every corpus\nand djvujs page at 30-200 dpi downscale, mask_aa on/off) hash equal to\nmain.\n\n5 alternating rounds of prebuilt binaries, both orders:\nrender_colorbook 9.5-12.5 -> 6.3-8.0 ms, color_downscale_cached\n9.8-11.0 -> 5.6-8.4 ms; nothing slower. A const-generic unswitched\nloop was tried first and was slower in every round (logged as\nAREA_AVG_UNSWITCH).\n\nClaude-Session: https://claude.ai/code/session_013WxUSVo8X8xL7mvWSkKB85\n\n* docs(perf): record CI's numbers for AREA_AVG_ROW_HOIST\n\nSame-job DjVuLibre table on #959: colorbook @ 150 dpi 4.26 vs 9.18 ms\n(2.2x faster, was 1.17x slower), boy @ 72 dpi 2.0x faster; every\narea-average bench faster in raw time even on a runner ~66% slower\nthan the baseline's.\n\nClaude-Session: https://claude.ai/code/session_013WxUSVo8X8xL7mvWSkKB85\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-11-03T12:32:20+02:00",
          "tree_id": "91378288bbd5552c675049825c43b2f02b33fcc2",
          "url": "https://github.com/matyushkin/djvu-rs/commit/0a3d5a31f3d54435bebbe4a500e209a65f7df9ce"
        },
        "date": 1793703569996,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 143000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7504000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47167000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45286000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d1cdd74f89e9400bf3a2e9b73331f356e181644a",
          "message": "perf(render): reuse the page buffer across pages in CLI and exporters (#965) (#970)\n\nA 300 dpi Letter RGBA page is 33.6 MB, above glibc's 32 MiB mmap\nthreshold, so every fresh page buffer is mapped, page-faulted in and\nunmapped again. Multi-page loops paid that once per page.\n\n- RenderRequest::pixmap_into renders into a caller-owned Pixmap and\n  keeps its allocation when the request can stream (no AA, Lanczos at\n  scale or rotation); otherwise it falls back to pixmap(). The pixel\n  limit is checked before the resize, so an over-limit size never\n  allocates.\n- The CLI PNG path keeps one Pixmap for the whole document.\n- CBZ streams rows into a reused RGB scratch buffer (rotation keeps the\n  pixmap path); EPUB reuses its RGBA scratch. Both draw scratch buffers\n  from a small pool, so the parallel exporter stays allocation-free in\n  steady state.\n\nwatchmaker, 12 pages at 300 dpi, Linux arm64: large (>= 16 MiB) mmaps\nper run drop from 12-13 to 1 for CLI PNG, CLI CBZ, library EPUB and a\npixmap loop; CLI CBZ best 1.275 -> 1.219 s, pixmap loop median\n0.654 -> 0.626 s. All outputs are byte-identical, including\n--rotate cw90.\n\nLogged as RENDER_BUFFER_REUSE in PERF_EXPERIMENTS.md and the index.\n\nCloses #965",
          "timestamp": "2026-11-10T19:47:52+02:00",
          "tree_id": "c1a226171effc0847f2191ffbe7e10fbdfc87bd6",
          "url": "https://github.com/matyushkin/djvu-rs/commit/d1cdd74f89e9400bf3a2e9b73331f356e181644a"
        },
        "date": 1794334338474,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 3764,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_decode_txtz",
            "value": 26977,
            "range": "± 299",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 159317,
            "range": "± 1179",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 260049,
            "range": "± 746",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 811748,
            "range": "± 4693",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 647345,
            "range": "± 1514",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1047396,
            "range": "± 32364",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 4067784,
            "range": "± 16367",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_large_all_chunks",
            "value": 31394296,
            "range": "± 206432",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_large_page",
            "value": 11996489,
            "range": "± 144896",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10583639,
            "range": "± 82749",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3878969,
            "range": "± 44875",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2524850,
            "range": "± 15904",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 936371,
            "range": "± 15995",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 657414,
            "range": "± 6589",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 239973,
            "range": "± 2824",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 8902190,
            "range": "± 587605",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 564659,
            "range": "± 12954",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2115359,
            "range": "± 13074",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 1865926,
            "range": "± 16179",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 20484090,
            "range": "± 138360",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 70305,
            "range": "± 384",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 3962998,
            "range": "± 31823",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 1851343,
            "range": "± 24246",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2760034,
            "range": "± 20860",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13223016,
            "range": "± 114200",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 4959361,
            "range": "± 23243",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 40179332,
            "range": "± 710780",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 501550640,
            "range": "± 2359562",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 12110366,
            "range": "± 23275",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 185714857,
            "range": "± 664459",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 12197470130,
            "range": "± 19363152",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 7394415,
            "range": "± 121662",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 9844579,
            "range": "± 95740",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 72852,
            "range": "± 1103",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 746360,
            "range": "± 4238",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 2791896,
            "range": "± 16442",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 10284333,
            "range": "± 97209",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1055718,
            "range": "± 14660",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 4254985,
            "range": "± 47684",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 4245594,
            "range": "± 14310",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 7462528,
            "range": "± 15577",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 17844875,
            "range": "± 199173",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 70406969,
            "range": "± 564120",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 61643338,
            "range": "± 310435",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 1497296,
            "range": "± 20059",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 7623703,
            "range": "± 36644",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 61725720,
            "range": "± 462598",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 70207280,
            "range": "± 447820",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 54179218,
            "range": "± 230157",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 53923617,
            "range": "± 111613",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 4200995,
            "range": "± 3532",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4347333,
            "range": "± 13880",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 61727362,
            "range": "± 206971",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 45807200,
            "range": "± 1086502",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 45531521,
            "range": "± 313602",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 637951,
            "range": "± 3751",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4378932,
            "range": "± 43448",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 54324570,
            "range": "± 273423",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 45771544,
            "range": "± 168661",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 4154259,
            "range": "± 17034",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 17201063,
            "range": "± 70810",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 35713,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 47065990,
            "range": "± 220002",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 71621,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 70562,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 35712,
            "range": "± 219",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 34852,
            "range": "± 407",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 4153193,
            "range": "± 21566",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 4163960,
            "range": "± 9963",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 54168379,
            "range": "± 540168",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 56344814,
            "range": "± 620368",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 45747430,
            "range": "± 646042",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 47934712,
            "range": "± 213377",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 36304,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1001446,
            "range": "± 6153",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 12351627,
            "range": "± 58400",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 213799912,
            "range": "± 909916",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1055965563,
            "range": "± 4011156",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1545999403,
            "range": "± 4938450",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2491087,
            "range": "± 16108",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 856,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 36195259,
            "range": "± 645830",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 25040262,
            "range": "± 390826",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 24874382,
            "range": "± 559805",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 4080150,
            "range": "± 8752",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 23560126,
            "range": "± 242178",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 11819,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 256237,
            "range": "± 1072",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 164045319,
            "range": "± 395335",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 13157021,
            "range": "± 133129",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 266088515,
            "range": "± 1663240",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2666032,
            "range": "± 25892",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 41218423,
            "range": "± 387362",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 1876484,
            "range": "± 33394",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 52223115,
            "range": "± 780574",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 56549948,
            "range": "± 423462",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 52806434,
            "range": "± 186836",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 154050,
            "range": "± 4857",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 10308282,
            "range": "± 132773",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 142000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7466000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47344000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45247000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d55adc428e7a01096c87986ef19197d6201f57c",
          "message": "perf(render): read the native FG44 cell directly in zoom_row (#971)\n\n* perf(render): read the native FG44 cell directly in zoom_row (#963)\n\nOn a native render fg_native_frac maps a page pixel to a whole FG44\ncell (tx = ty = 0), yet every foreground pixel then ran\nsample_bilinear: four bounds-checked fetches and 12 multiplies that\nreturn the one pixel at (px / red, row), plus two integer divisions.\nDivision is cheap on Apple cores and slow on common x86 parts, which\nfits a residual that shows only on x86 runners.\n\nzoom_row now hoists the FG44 row once per output row (FgNativeRow) and\nreads the cell directly. The column division is a multiply by\nfloor(2^32 / red) + 1, exact for every px < 2^32 / red. The non-native\nFG44 path keeps sample_bilinear.\n\nByte-identical: an exhaustive unit test against fg_native_frac +\nsample_bilinear for reductions 1-12 over a 65 535-px row, and 1 474\ncorpus renders (native, 72-600 dpi, mask_aa on/off) equal to main.\n\nApple M1 Max, alternating prebuilt binaries: watchmaker @ 300 dpi into a\nreused buffer 30.5-32.1 -> 27.1-27.3 ms (-11 %) in every round, both\norders; other render rows within +/-1.3 %.\n\nLogged as ZOOM_ROW_FG_NATIVE_CELL in PERF_EXPERIMENTS.md and the index.\n\nCloses #963\n\n* docs(perf): record the x86 CI result for ZOOM_ROW_FG_NATIVE_CELL\n\nCI run 42687565965: native colour rows -6.3...-8.5 % against the main\nartifact (median delta -0.3 %), same-job ratio vs libdjvulibre 1.03x. The\ngain on x86 is about 7-9 %, no more than on the M1.\n\nRefs #963\n\n* docs(perf): record the second x86 run and the render_page/dpi/144 gate failure\n\nCI run 42861058346 (AMD EPYC 7763, same-runner gate): native colour rows\n-16 %, native bilevel and palette rows -7 %, render_page/dpi/144 +8.6 %.\nThe failed row does not take the new path; the sign flips between CPUs.\nIt is machine-code movement in the zoom_row loop.",
          "timestamp": "2026-11-10T20:15:02+02:00",
          "tree_id": "529d104382d4c5e18671e200e1885e3e50f4b0b0",
          "url": "https://github.com/matyushkin/djvu-rs/commit/3d55adc428e7a01096c87986ef19197d6201f57c"
        },
        "date": 1794335919130,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 109000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6149000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40600000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 38867000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "151af6392839d50d797b8c53d927dd6a237c6456",
          "message": "chore(main): release 0.44.1 (#956)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T21:44:06+02:00",
          "tree_id": "6bd3e6ef22beb66cf3da4feb8788b85c04d7285b",
          "url": "https://github.com/matyushkin/djvu-rs/commit/151af6392839d50d797b8c53d927dd6a237c6456"
        },
        "date": 1794341069460,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 76000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 4475000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 29865000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 28872000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9b38a1a1a3d6315af0c775b837e35ebdb8edffac",
          "message": "chore(deps): bump png, tiff, miniz_oxide, jpeg-encoder, sha2 and criterion (#978)\n\npng 0.17 -> 0.18, tiff 0.9 -> 0.11, miniz_oxide 0.8 -> 0.9,\njpeg-encoder 0.6 -> 0.7, sha2 0.10 -> 0.11, criterion 0.5 -> 0.8.\n\nCode changes the new versions need:\n- png 0.18: Reader::output_buffer_size returns Option<usize>; a frame that\n  does not fit the address space is now a decode error in png_io.\n- tiff 0.11: compression is set per encoder, not per image. The export\n  mode is per document, so the encoder takes Deflate for bilevel files and\n  stays uncompressed for colour files.\n- jpeg-encoder 0.7: add_app_segment takes Vec<u8> (two test helpers).\n\nBilevel and colour TIFF output keeps its pixels and its compression; each\nfile grows by 28 bytes of TIFF structure.",
          "timestamp": "2026-11-12T08:51:07+02:00",
          "tree_id": "9499b8f6e4a7f0a35269ed5a238113cf4e85a0e9",
          "url": "https://github.com/matyushkin/djvu-rs/commit/9b38a1a1a3d6315af0c775b837e35ebdb8edffac"
        },
        "date": 1794467731091,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 142000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7452000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47324000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45313000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "620961c5a26c793d19edc0aab0416b2fd7aefaa6",
          "message": "build(deps)!: bump wide to 1.7 and raise the MSRV to 1.89 (#981)\n\n* build(deps)!: bump wide to 1.7 and raise the MSRV to 1.89\n\nwide 1.x (and every wide release since 0.8.3) declares rust-version 1.89.\nThe project MSRV was 1.88, so the bump needs the MSRV raise.\n\nBREAKING CHANGE: the minimum supported Rust version is now 1.89.\n\nThe CI job is renamed from 'MSRV (1.88)' to 'MSRV': the branch ruleset\nrequires this check by name, and a versioned name needs a ruleset edit on\nevery MSRV bump.\n\n* docs(perf): record the wide 1.7 benchmark (WIDE_1_7_BUMP)\n\n* perf(iw44): explicit SSE2 stride-1 load/store in the inverse wavelet\n\nWith wide 1.7 LLVM built the eight-value loads of the x86-64 baseline path\nfrom scalar movzwl + pinsrw chains, and the PR benchmark showed the IW44\nrender benches 3-5 % slower on the same runner. The stride-1 load and store\nnow use SSE2 intrinsics directly, as the AVX2, NEON and simd128 paths do.\n\ninverse_wavelet_transform_from, x86_64-unknown-linux-gnu, instructions:\n4924 (wide 0.7.33) -> 5121 (wide 1.7.1) -> 4872 (this commit).\n\n* docs(perf): record the x86-64 result of the wide 1.7 bump (WIDE_1_7_BUMP)",
          "timestamp": "2026-11-12T14:50:01+02:00",
          "tree_id": "6652caf4a86e7e19f9b3f2a38c08c26967d7db8e",
          "url": "https://github.com/matyushkin/djvu-rs/commit/620961c5a26c793d19edc0aab0416b2fd7aefaa6"
        },
        "date": 1794489277556,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 142000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7496000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47211000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45112000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a329e2ad3bd9f710fcfeb758939f58626a6eb69a",
          "message": "chore(main): release 0.45.0 (#985)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-12T22:00:33+02:00",
          "tree_id": "ffde280610b41be50d930b07847e634038df7f85",
          "url": "https://github.com/matyushkin/djvu-rs/commit/a329e2ad3bd9f710fcfeb758939f58626a6eb69a"
        },
        "date": 1794515144854,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 3619,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_decode_txtz",
            "value": 26254,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 119604,
            "range": "± 1965",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 244654,
            "range": "± 2724",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 883534,
            "range": "± 3932",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 458829,
            "range": "± 18598",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1049843,
            "range": "± 21308",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 4173569,
            "range": "± 7339",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_large_all_chunks",
            "value": 33659389,
            "range": "± 270733",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_large_page",
            "value": 13753136,
            "range": "± 254053",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 11553740,
            "range": "± 190303",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 4081505,
            "range": "± 231392",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2655190,
            "range": "± 14320",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 990435,
            "range": "± 5739",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 698095,
            "range": "± 5516",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 258483,
            "range": "± 8214",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 10182174,
            "range": "± 324419",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 608666,
            "range": "± 7393",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2280805,
            "range": "± 74382",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 1888230,
            "range": "± 25801",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 20155989,
            "range": "± 46357",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 64304,
            "range": "± 1864",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 3847839,
            "range": "± 23451",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 1948876,
            "range": "± 48203",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 3020748,
            "range": "± 24635",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 11815016,
            "range": "± 63135",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 5334085,
            "range": "± 18863",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 43948815,
            "range": "± 745036",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 535529124,
            "range": "± 6038037",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 13093056,
            "range": "± 48212",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 188017280,
            "range": "± 177517",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 13087033736,
            "range": "± 36125463",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 7227338,
            "range": "± 128562",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 10221403,
            "range": "± 150018",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 68631,
            "range": "± 511",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 818632,
            "range": "± 21450",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 2893552,
            "range": "± 28541",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 10261858,
            "range": "± 44716",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1175530,
            "range": "± 12673",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 4279508,
            "range": "± 46285",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 4281294,
            "range": "± 34962",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 7671887,
            "range": "± 6871",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 18400481,
            "range": "± 127631",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 69071788,
            "range": "± 1108174",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 64823200,
            "range": "± 1032215",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 1514177,
            "range": "± 12867",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 7977074,
            "range": "± 78655",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 64757337,
            "range": "± 1255674",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 68449215,
            "range": "± 301816",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 52423614,
            "range": "± 278237",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 52687781,
            "range": "± 66359",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 4344833,
            "range": "± 17942",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4657518,
            "range": "± 33802",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 65464644,
            "range": "± 531638",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 48617847,
            "range": "± 889205",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 48290135,
            "range": "± 110675",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 444760,
            "range": "± 8288",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4665561,
            "range": "± 4875",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 52397369,
            "range": "± 156996",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 48570640,
            "range": "± 83319",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 4199362,
            "range": "± 4655",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 18546543,
            "range": "± 17431",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 32655,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 51107762,
            "range": "± 308455",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 66186,
            "range": "± 673",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 72332,
            "range": "± 1365",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 32693,
            "range": "± 291",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 33621,
            "range": "± 241",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 4217180,
            "range": "± 29829",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 4050543,
            "range": "± 18520",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 52362449,
            "range": "± 1018337",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 55103657,
            "range": "± 123150",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 48693701,
            "range": "± 462605",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 50894535,
            "range": "± 125559",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 33556,
            "range": "± 737",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1120422,
            "range": "± 10035",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 13023885,
            "range": "± 60170",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 234723558,
            "range": "± 1221196",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1101335064,
            "range": "± 4888301",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1643510276,
            "range": "± 3715031",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2077602,
            "range": "± 51508",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 558,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 35568558,
            "range": "± 1349782",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 26154588,
            "range": "± 1153405",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 25311859,
            "range": "± 1231666",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 4164442,
            "range": "± 13610",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 26068822,
            "range": "± 462673",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 12054,
            "range": "± 566",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 172671,
            "range": "± 3494",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 159876020,
            "range": "± 668956",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 14356461,
            "range": "± 33614",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 292197944,
            "range": "± 1784621",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2858451,
            "range": "± 27663",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 41736506,
            "range": "± 1362810",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 1834025,
            "range": "± 48546",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 53305933,
            "range": "± 171831",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 43211582,
            "range": "± 1572760",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 45578947,
            "range": "± 544545",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 131966,
            "range": "± 697",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 10150445,
            "range": "± 199383",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 141000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 8204000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 51356000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 49050000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9703060c2e6496d63d31e45fbaeac0243d53bcff",
          "message": "ci(publish): decode cargo output as UTF-8 in the license-notices step (#986)\n\n* ci(publish): decode cargo output as UTF-8 in the license-notices step\n\nThe Windows wheel job of the v0.45.0 packaging run failed in\n\"Generate third-party notices\" (run 43296084957):\n\n  UnicodeDecodeError: 'charmap' codec can't decode byte 0x9d\n\nscripts/third_party_notices.py read the output of `cargo about` with the\nlocale code page. On a Windows runner that is cp1252, which has no\ncharacter for byte 0x9d, the last byte of a UTF-8 right double quote. A\nlicense text that came in with the dependency updates since v0.44.1\nholds such a quote. The matrix is fail-fast, so the other wheel jobs\nwere cancelled and nothing reached PyPI or npm.\n\n- the script passes encoding=\"utf-8\" to subprocess.run and to\n  write_text;\n- both \"Generate third-party notices\" steps set PYTHONUTF8=1. The\n  workflow checks out the requested tag, so a rebuild of v0.45.0 runs\n  that tag's copy of the script; the variable fixes it from the workflow\n  side.\n\nPull requests build only the linux-x64-manylinux-pr wheel, so this\nfailure could not show before the release run.\n\n* style: satisfy clippy 1.100 (needless_range_loop, manual_is_multiple_of, type_complexity)\n\nRust 1.100.0 (2026-11-09) widened these lints, and CI on main turned red\non Lint and wasm32. The rewritten loops keep the same results; the\nno_std annotations_shared signature mirrors SharedAnnotations of the std\nbuild, so it gets an allow instead of a new public alias.",
          "timestamp": "2026-11-12T22:49:27+02:00",
          "tree_id": "82d905a2ffcb75406d5e411307555ead742d6015",
          "url": "https://github.com/matyushkin/djvu-rs/commit/9703060c2e6496d63d31e45fbaeac0243d53bcff"
        },
        "date": 1794517966140,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 78000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 4563000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 30230000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 29920000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad7bfedc69a933ca9c011dd1cdae14c9ba336028",
          "message": "docs(migration): add an upgrade guide for 0.30 to 0.45 and a changelog roll call (#995)\n\nThree crates on crates.io depend on djvu-rs 0.30, 0.33 and 0.41 while the\ncurrent release is 0.45. Until now the only upgrade path was to read twelve\nchangelog entries (#992).\n\n- docs/migration.md: the breaking changes of every release from 0.31.0 to\n  0.45.0, each with the code before and after, and a table of the 0.35.x\n  bug fixes that change results without breaking the API.\n- src/lib.rs: compile the guide's examples as doctests. A block with old\n  code is marked compile_fail, so the build proves it no longer compiles.\n- tests/migration_sync.rs: fail when CHANGELOG.md lists breaking changes\n  for a release that has no section in the guide.\n- README.md, CONTRIBUTING.md, docs/api-compatibility.md: link the guide and\n  state the rule.\n\nEach old-code block was also built against the last release before its\nchange (passes) and against the release that made the change (fails with\nthe error the guide describes).",
          "timestamp": "2026-11-17T00:00:47+02:00",
          "tree_id": "731ee153243fb935276b1cdb1be9a5714ae46049",
          "url": "https://github.com/matyushkin/djvu-rs/commit/ad7bfedc69a933ca9c011dd1cdae14c9ba336028"
        },
        "date": 1794867779485,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 101000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5225000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 31820000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 30230000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1b47c198422605fab13f1c8cb9162115abffb7f",
          "message": "feat(ocr)!: remove the ocr-neural placeholder and its alias (#999)\n\nThe `ocr-neural` feature exposed `ocr_neural::CandleBackend`, whose\n`load()` always returned `OcrError::InitFailed`. `ocr-neural-candle` was a\ndeprecated no-op alias for it (since 2026-05-17). Neither did any work,\nand a placeholder must not be in the surface that 1.0 freezes (#989, #993).\n\n- Delete `src/ocr_neural.rs` and both features.\n- Remove the `--backend candle` value of `djvu ocr`; it only printed an\n  error.\n- Drop two advisory ignores in `deny.toml` for crates that the former\n  Candle stack pulled in and that are no longer in `Cargo.lock`.\n- Add the 0.46.0 section to `docs/migration.md` and update the feature\n  lists in the README, the guide and the compatibility policy.\n\nPart of #989.\n\nBREAKING CHANGE: the features `ocr-neural` and `ocr-neural-candle`, the\nmodule `ocr_neural` with `CandleBackend`, and the CLI value\n`--backend candle` are removed. Use `ocr-tesseract`, or `ocr-onnx` for the\nexperimental neural backend.",
          "timestamp": "2026-11-17T22:46:18+02:00",
          "tree_id": "f72e025f72d7cae86c117c8a7f2219cfb0d44ca4",
          "url": "https://github.com/matyushkin/djvu-rs/commit/c1b47c198422605fab13f1c8cb9162115abffb7f"
        },
        "date": 1794949894452,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 110000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6190000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40600000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 38643000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8e86c93214f9f10093c2c696945cfef0c9e500d",
          "message": "chore(main): release 0.46.0 (#1000)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-17T23:20:57+02:00",
          "tree_id": "2d96447b4722eb771007197373582c440a195181",
          "url": "https://github.com/matyushkin/djvu-rs/commit/c8e86c93214f9f10093c2c696945cfef0c9e500d"
        },
        "date": 1794951916511,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 115000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6365000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 43182000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40826000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "263189f2f3dea4e31ae0d3229195899cbdf4a9f0",
          "message": "feat(render)!: remove the deprecated render functions, RenderOptions::scale, Pixmap::new and OcrExportError (#1002)\n\nPart of #993 (Release 1.0): the deprecated Rust surface.\n\nRemoved:\n\n- djvu_render: render_into, render_into_with_limits,\n  render_pixmap_with_report, render_pixmap_with_limits, render_streaming,\n  render_region, render_region_tiled, render_coarse, render_progressive and\n  render_progressive_step. RenderRequest (since 0.39.0) replaces all ten.\n- RenderOptions::scale. The renderer has ignored it since 0.20.1.\n- Pixmap::new in djvu-pixmap. Pixmap::try_new (since 0.34.0) replaces it.\n- text_serialize::OcrExportError, an alias of TextSerializeError since\n  0.21.0.\n\nNo #[deprecated] item and no #[allow(deprecated)] is left in the Rust code.\nThe Python and WebAssembly bindings keep their deprecated method names for\nnow; a separate change removes them.\n\nrender_pixmap, render_gray8, render_progressive_all, ProgressiveDecoder and\nthe method DjVuPage::render_into stay.\n\nThe in-crate render tests keep their bodies. They call shorthands in\nsrc/djvu_render/tests/mod.rs that build a RenderRequest, or reach the\ninternal region renderer where a test needs a rectangle before rotation.\nA new test checks the rectangle conversion table of docs/migration.md.\n\nBREAKING CHANGE: the ten deprecated render_* functions of djvu_render, RenderOptions::scale, Pixmap::new and text_serialize::OcrExportError are removed. Use RenderRequest, Pixmap::try_new and TextSerializeError. A RenderRequest region addresses the page after its rotation; a coarse render of a page without a background returns RenderError::NoBackground; Quality::Step accepts only step 0 on a page without background chunks. See the 1.0.0 section of docs/migration.md.",
          "timestamp": "2026-11-18T01:14:04+02:00",
          "tree_id": "9e1e67fcfdad1b352d72a6ba3c12a83cfcf87c80",
          "url": "https://github.com/matyushkin/djvu-rs/commit/263189f2f3dea4e31ae0d3229195899cbdf4a9f0"
        },
        "date": 1794958586131,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 110000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6133000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 40477000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 38957000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30a90cac9f38bdd4893102b61eca9b960215edca",
          "message": "feat(bindings)!: remove the deprecated render methods from the Python and WebAssembly packages (#1003)\n\nThe Python package and the npm package each keep one render call that takes\na region and a quality: Page.render in Python, WasmPage.render_request in\nJavaScript. This change removes the older methods, which carried a\ndeprecation note since 0.40.0:\n\n- Python: Page.render_region, Page.render_coarse, Page.render_progressive.\n  They emitted a DeprecationWarning.\n- WebAssembly: WasmPage.render_coarse, render_progressive,\n  render_into_pixmap, render_progressive_into_pixmap. They carried a\n  @deprecated note.\n\nWasmPage.render, the tile methods and the lazy loaders stay. The type stub\ndjvu_rs.pyi, the Python guide, docs/guide.md and docs/tile-rendering.md\nfollow. docs/migration.md gains a subsection in its 1.0.0 section with the\nreplacement for each removed method.\n\nBREAKING CHANGE: the Python methods Page.render_region, Page.render_coarse and Page.render_progressive, and the WebAssembly methods WasmPage.render_coarse, render_progressive, render_into_pixmap and render_progressive_into_pixmap are removed. Use Page.render(dpi, size=, region=, quality=) in Python and WasmPage.render_request with a WasmRenderRequest in JavaScript. A coarse render of a page without a background raises DecodeError in Python and throws in JavaScript; the removed methods returned None and undefined. See the 1.0.0 section of docs/migration.md.",
          "timestamp": "2026-11-18T01:33:54+02:00",
          "tree_id": "1eca329a8cf8dd2ff1e59933ba4ae20431367cc8",
          "url": "https://github.com/matyushkin/djvu-rs/commit/30a90cac9f38bdd4893102b61eca9b960215edca"
        },
        "date": 1794960192318,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 123000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6542000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 43103000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 41355000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1bfefb387c42ea8552df206f994c2c7c88763fb2",
          "message": "feat(api)!: mark the options structs, report structs and options enums non_exhaustive (#1006)\n\nA struct with all-public fields cannot gain a field without a break, and an\nexhaustive enum cannot gain a variant. 0.34.0 solved this for the optimizer\ntypes. This change does the same once for the rest of the stable surface,\nso that 1.x releases can add options and report fields without a major\nrelease (#993).\n\n- Options structs: RenderOptions, PdfOptions, EpubOptions, CbzOptions,\n  TiffOptions, SegmentOptions, ResourceLimits, ParseOptions,\n  ValidateOptions, IngestPolicy, TileRenderControls, HocrOptions,\n  AltoOptions, OcrOptions, CacheBudgetOptions, Jb2EncodeOptions and\n  Iw44EncodeOptions are #[non_exhaustive]. Each has one with_<field>\n  method per public field; RenderOptions::new(width, height) sets the two\n  fields every render needs. Reading and assigning a field did not change.\n- Report structs, which the crate only returns, are #[non_exhaustive]:\n  RenderReport, RenderRecovery, ValidationReport, ValidationSummary,\n  Finding, ResourceEstimate, QualityReport, ColorQualityReport,\n  ResourceLimitExceeded, SavePatchStats, RewriteItem, TileCacheUsage,\n  OptimizationResult, PlaneDiff, SemanticDiff, EditPlan, PlannedEdit,\n  ComponentNode, ComponentDedup, PageRemoval, IndirectDocument,\n  SegmentedPage, CcStats, EncodedBlit, SymbolBox and ChunkRecord.\n- Options and classification enums are #[non_exhaustive]: Resampling,\n  RecoveredLayer, EncodeQuality, BilevelCodec, FgbzPaletteOptions,\n  Iw44Target, Binarization, AlphaCompositing, IccHandling,\n  DepthDownconversion, TiffMode, TiffBilevelCompression, Severity, Layer,\n  ResourceLimitAxis, OptimizationPreset, EditOperation, EditOperationKind,\n  EditTarget, UnreachablePolicy, DjvmSpool, ComponentNodeKind and\n  ThumbnailStrategy.\n- Jb2EncodeOptions::with_lossy_threshold and with_despeckle were\n  constructors. They are now methods on a value like the other with_*\n  methods, and with_despeckle takes the Option<u32> of its field.\n- The module aliases djvu_rs::bzz_new and djvu_rs::iw44_new are removed.\n  docs/api-compatibility.md listed them as deprecated since 0.28.0.\n\nPlain data stays constructible by literal: Rect, Color, RenderRect,\nTileRect, Pixmap, GrayPixmap, Bitmap, FgbzColor, PageInfo, TextLayer,\nTextZone, Paragraph, DjVuBookmark, DjVuMetadata, EditRequest and the\ncomponent identity types. The enums that the format or geometry closes stay\nexhaustive: TextZoneKind, Rotation, UserRotation, annotation::Shape,\nComponentKind, PlaneStatus and iff::Chunk.\n\nThe tests, examples, benches, fuzz targets, the CLI and the Python binding\nbuild their options with the new methods. docs/api-compatibility.md gains\nthe extensible-type rule; docs/migration.md gains four subsections in its\n1.0.0 section, with a form that compiles on both 0.46 and 1.0.\n\nBREAKING CHANGE: the options structs (RenderOptions, PdfOptions, EpubOptions, CbzOptions, TiffOptions, SegmentOptions, ResourceLimits, ParseOptions, ValidateOptions, IngestPolicy, TileRenderControls, HocrOptions, AltoOptions, OcrOptions, CacheBudgetOptions, Jb2EncodeOptions, Iw44EncodeOptions) are #[non_exhaustive]: build them with Default and the with_<field> methods, or RenderOptions::new(width, height), not with a struct literal. The report structs are #[non_exhaustive] and cannot be built outside the crate. A match on an options enum (Resampling, EncodeQuality, Iw44Target, Severity, EditOperation and the others listed in docs/migration.md) needs a `_` arm. Jb2EncodeOptions::with_lossy_threshold and with_despeckle are methods on a value: write Jb2EncodeOptions::default().with_lossy_threshold(x) and .with_despeckle(Some(n)). The module aliases bzz_new and iw44_new are removed: use bzz and iw44. See the 1.0.0 section of docs/migration.md.",
          "timestamp": "2026-11-18T01:58:32+02:00",
          "tree_id": "3940b10b3abaa5ea2dfcbaaf88fde6b22f3133fc",
          "url": "https://github.com/matyushkin/djvu-rs/commit/1bfefb387c42ea8552df206f994c2c7c88763fb2"
        },
        "date": 1794961571621,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 126000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7073000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45581000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 43676000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com",
            "name": "djvu-rs-release-matyushkin[bot]",
            "username": "djvu-rs-release-matyushkin[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "04bc89884f9c07107ba2806d14035db87b590451",
          "message": "chore(main): release 1.0.0-rc.1 (#1005)\n\nCo-authored-by: djvu-rs-release-matyushkin[bot] <335799138+djvu-rs-release-matyushkin[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-19T20:09:57+02:00",
          "tree_id": "0d3dfbca0142c8e0b7f3843afee10b971d30b920",
          "url": "https://github.com/matyushkin/djvu-rs/commit/04bc89884f9c07107ba2806d14035db87b590451"
        },
        "date": 1795113270339,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 3781,
            "range": "± 162",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_decode_txtz",
            "value": 27275,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 164026,
            "range": "± 3492",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 261077,
            "range": "± 1557",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 823201,
            "range": "± 2533",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 651865,
            "range": "± 5270",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 1041679,
            "range": "± 23454",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 4106786,
            "range": "± 13731",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_large_all_chunks",
            "value": 31193148,
            "range": "± 156944",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_large_page",
            "value": 11821670,
            "range": "± 165751",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 10459375,
            "range": "± 165014",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 3959174,
            "range": "± 26102",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 2497054,
            "range": "± 13456",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 925323,
            "range": "± 15714",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 647551,
            "range": "± 6504",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 237935,
            "range": "± 1529",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 9342628,
            "range": "± 82486",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 544218,
            "range": "± 1436",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 2113432,
            "range": "± 24539",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 1861958,
            "range": "± 18579",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 20374695,
            "range": "± 190734",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 70200,
            "range": "± 619",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 3968315,
            "range": "± 27513",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 1869434,
            "range": "± 33933",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 2852854,
            "range": "± 15455",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 13310842,
            "range": "± 165232",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 5035546,
            "range": "± 24199",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 40941940,
            "range": "± 704189",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 521243443,
            "range": "± 3428431",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 12419808,
            "range": "± 20460",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 185560969,
            "range": "± 526103",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 12028833137,
            "range": "± 19762669",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 7432679,
            "range": "± 147242",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 9268156,
            "range": "± 494166",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 69532,
            "range": "± 561",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 807540,
            "range": "± 1591",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 2908661,
            "range": "± 10137",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 10472936,
            "range": "± 43945",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 1056771,
            "range": "± 11850",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 4162295,
            "range": "± 15999",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 4155731,
            "range": "± 15928",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 7792859,
            "range": "± 35596",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 18100369,
            "range": "± 124120",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 66004002,
            "range": "± 494240",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 63715180,
            "range": "± 691345",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 1429884,
            "range": "± 20065",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 7404284,
            "range": "± 56559",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 63406549,
            "range": "± 117084",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 65746329,
            "range": "± 947002",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 49793509,
            "range": "± 305688",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 49943594,
            "range": "± 161638",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 4322865,
            "range": "± 3260",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 4374286,
            "range": "± 7510",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 63642803,
            "range": "± 176437",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 47504279,
            "range": "± 72606",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 47405503,
            "range": "± 171067",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 651112,
            "range": "± 1376",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 4365475,
            "range": "± 17953",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 49869795,
            "range": "± 202409",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 47585881,
            "range": "± 59612",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 4041507,
            "range": "± 85279",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 17226496,
            "range": "± 110344",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 34285,
            "range": "± 122",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 49054864,
            "range": "± 91870",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 68558,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 70175,
            "range": "± 278",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 34124,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 34826,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 4036665,
            "range": "± 9876",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 4129886,
            "range": "± 23256",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 49867341,
            "range": "± 264822",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 52117349,
            "range": "± 979829",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 47551906,
            "range": "± 849927",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 50030694,
            "range": "± 649807",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 34596,
            "range": "± 944",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 1036731,
            "range": "± 9486",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 12203160,
            "range": "± 69465",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 217606914,
            "range": "± 478236",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 1050768043,
            "range": "± 4654313",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1591662825,
            "range": "± 1959360",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 7997444,
            "range": "± 51555",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 857,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 35954902,
            "range": "± 475612",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 25464743,
            "range": "± 515165",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 25497543,
            "range": "± 358905",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 4100443,
            "range": "± 15975",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 23485037,
            "range": "± 464198",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 11919,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 256971,
            "range": "± 5294",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 163689825,
            "range": "± 500313",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 13216571,
            "range": "± 551685",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 268971278,
            "range": "± 3082273",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2706319,
            "range": "± 33948",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 42022725,
            "range": "± 590937",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 1912981,
            "range": "± 22528",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 50232139,
            "range": "± 1799766",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 40089413,
            "range": "± 276169",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 41740388,
            "range": "± 554383",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 154417,
            "range": "± 1168",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 10515370,
            "range": "± 149642",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 144000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7683000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47746000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45610000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea978d9eb1ac74ca0e0591f56285d2b79d0678a3",
          "message": "fix(pdf): keep non-ASCII text in the text layer, outline titles and link URIs (#1017)\n\nThe invisible text layer used Helvetica with WinAnsiEncoding and replaced\nevery non-ASCII character with '?', so search and copy did not work for\nCyrillic, Greek or accented Latin books.\n\n- Text layer: a Type0 font with Identity-H, 2-byte codes and a ToUnicode\n  map. The embedded font program is a generated TrueType file with one\n  empty glyph. The /W array comes from the advance table that sizes the\n  text runs.\n- Outline titles: UTF-16BE hex strings with a byte-order mark.\n- Link and bookmark URIs: non-ASCII characters are percent-encoded.\n\nA character outside the Basic Multilingual Plane is written as U+FFFD.\n\nFixes #1012",
          "timestamp": "2026-11-24T13:09:28+02:00",
          "tree_id": "7451936d11b882395aa402298413792d96d7e17f",
          "url": "https://github.com/matyushkin/djvu-rs/commit/ea978d9eb1ac74ca0e0591f56285d2b79d0678a3"
        },
        "date": 1795520017405,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 127000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 6617000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 44777000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 41909000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4c9c70a555d2560fc26ae8d55e6eebadecfdccd9",
          "message": "feat(wasm): ship a ready-made <djvu-viewer> web component (#1021)\n\n* feat(wasm): ship a ready-made <djvu-viewer> web component (#991)\n\nThe npm package gets a 'djvu-rs/viewer' entry: a custom element without a\nframework, with TypeScript declarations. A Web Worker decodes. The element\nscrolls pages in one column, keeps only the pages near the viewport decoded,\ndraws tiles at the current zoom (coarse first, then sharp), opens the file\nthrough HTTP Range requests with a fallback to a full download, and has a\nselectable text layer.\n\nWasmLazyDocument.page(index) returns a WasmLazyPage with tiles and text\nzones, so a lazily opened document can feed a tiled viewer.\n\nA new workflow runs a headless-browser smoke test and publishes the demo\nto gh-pages under dev/viewer/.\n\n* ci(viewer): install cargo-about for the package build",
          "timestamp": "2026-11-24T17:23:40+02:00",
          "tree_id": "22fbedf897b45ae1100722fc711fb4250ebc51c5",
          "url": "https://github.com/matyushkin/djvu-rs/commit/4c9c70a555d2560fc26ae8d55e6eebadecfdccd9"
        },
        "date": 1795535263002,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 142000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7415000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47122000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45133000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81a4f6b3a481fe55da23d231fa74beb4e9ef63b8",
          "message": "feat(api)!: record the 1.0 surface review; gate the C API, hide wasm, widen the semver gate (#1022)\n\n* feat(api)!: record the 1.0 surface review; gate the C API, hide wasm, widen the semver gate\n\nItem 4 of #993: the public surface of the root crate and the seven codec\ncrates, reviewed item by item. docs/api-review-1.0.md records about 70\nfindings in six groups, the maintainer's decisions, and what is accepted\nas it is. This change lands group A, the gate and the tiers, which the\nother groups rely on.\n\n- cargo-semver-checks now also checks djvu-rs with the stable writer and\n  async features, and the seven codec crates. Before, only djvu-rs with\n  default features was gated.\n- The C ABI (`djvu_rs::ffi`) moves behind a new experimental `ffi`\n  feature. It was compiled into every `std` build with no shipped header.\n- `djvu_rs::wasm` is `#[doc(hidden)]`: its contract is the npm package\n  (new \"Binding tier\" in docs/api-compatibility.md §1).\n- The `jpeg` feature is removed: it enabled nothing that `std` does not.\n- §1 states the rules for third-party types, `#[doc(hidden)]` items,\n  encoder output and serialized forms (JSON is versioned by\n  EDIT_SCHEMA_VERSION, not by the crate version).\n- Experimental items open their rustdoc with `**Experimental:**`.\n\nBREAKING CHANGE: `djvu_rs::ffi` needs the `ffi` feature; the `jpeg`\nfeature is removed; `djvu_rs::wasm` is no longer part of the Rust API.\nSee docs/migration.md, 1.0.0.\n\nRefs #993\n\n* ci(api): run each semver-checks configuration as its own matrix job\n\nA second run of cargo-semver-checks-action in one job finds the first\nrun's baseline checkout under the workspace and fails on two djvu-rs\nmanifests (\"package `djvu-rs` is ambiguous\").\n\nRefs #993",
          "timestamp": "2026-11-25T03:41:05+02:00",
          "tree_id": "6f07306d2b81a035870fa80c45120d54c844d1e1",
          "url": "https://github.com/matyushkin/djvu-rs/commit/81a4f6b3a481fe55da23d231fa74beb4e9ef63b8"
        },
        "date": 1795572293574,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 142000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7456000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 46923000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45164000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4985820be4267e2cba07278180fb0046cf5b5b01",
          "message": "feat(errors)!: own djvu_rs::Error and give every error a typed source (#1023)\n\n* feat(error)!: own djvu_rs::Error and keep typed error sources\n\nGroup B (errors) of the pre-1.0 API review (#993, item 4), rows B1, B2,\nB3/B5/B7 (document, resolver and mutation parts) and B6.\n\n- B1: `djvu_rs::Error` is a new `#[non_exhaustive]` enum defined in the\n  root crate: `Io(io::Error)`, `Doc(DocError)`, `Render(RenderError)` and\n  `NoThumbnail { page }`. `Document`/`Page` no longer flatten failures into\n  `FormatError(String)`; `Error::resource_limit()` returns a configured\n  limit as a `ResourceLimitExceeded`, and `source()` reaches it too.\n  `djvu_rs::error::{Error, LegacyError}` are removed.\n- djvu-iff: `LegacyError`, its alias `djvu_iff::Error` and the dead\n  `InvalidMagic` variant are removed. The owned tree parser `parse` now\n  returns `IffError` (TooShort / Truncated / ChunkTooLong /\n  DepthLimitExceeded). Crate docs no longer call it a legacy API.\n- B7: `IffError::UnknownFormType` (never constructed) and\n  `DocError::InvalidUtf8` (not produced since #524) are removed.\n- B2: `DjVuError` is removed; its only user, `fgbz_encode::decode_fgbz`,\n  is now a test-only `pub(crate)` oracle. Its proptest moves into the\n  module.\n- B3: `DocError::Smmr` carries `SmmrError` (which now implements\n  `Error`); `DocError::IndirectResolve` is `{ name, source: Box<DocError> }`\n  instead of dropping the resolver error; `ComponentResolveError::Failed`\n  carries `source: Box<dyn Error + Send + Sync>` instead of `reason:\n  String`; `MutError::RewriteIo` carries `source: io::Error`.\n- B5: `ComponentResolveError` no longer derives `Clone`.\n- B6: `MutError::Parse` and `MutError::InfoParse` become `MutError::Iff`,\n  `MutError::SaveIo` becomes `MutError::Io`.\n- docs/api-compatibility.md §1/§7 name `Error` and the real wrapping\n  variants instead of `DjVuError`.\n\nBREAKING CHANGE: `djvu_rs::Error` is a new enum (variants `Io`, `Doc`,\n`Render`, `NoThumbnail`; no `Clone`/`PartialEq`); `djvu_rs::error::Error`,\n`djvu_rs::error::LegacyError`, `djvu_iff::LegacyError`, `djvu_iff::Error`,\n`DjVuError` and `fgbz_encode::decode_fgbz` are removed; `iff::parse`\nreturns `IffError`; `IffError::UnknownFormType` and `DocError::InvalidUtf8`\nare removed; `DocError::Smmr`, `DocError::IndirectResolve`,\n`ComponentResolveError::Failed` and `MutError::RewriteIo` change payloads;\n`ComponentResolveError` is not `Clone`; `MutError::{Parse, InfoParse}` are\nmerged into `MutError::Iff` and `MutError::SaveIo` is renamed `MutError::Io`.\n\n* feat(errors)!: type the encoder, optimizer, DJVM and component-graph errors\n\nGroup B (errors) of the 1.0 API review, rows B3/B4/B5/B6/B10 for the\nencoder, optimizer, DJVM and component-graph modules (#993, item 4).\n\n- B10: rename chunk_encode::EncodeError to ChunkEncodeError (Display\n  unchanged), so it no longer shares a name with djvu_encode::EncodeError.\n- B4: djvu_encode::EncodeError gains InvalidProfile { quality, reason },\n  DimensionsTooLarge { width, height }, MaskSizeMismatch { page },\n  MaskCountMismatch { masks, pages } and Djvm(DjvmError) with a source.\n  Unsupported is kept only for the streaming lossy refusal and its\n  internal fallback.\n- B3/B5: GraphError is now the hard-failure type of ComponentGraph::parse\n  (Iff(IffError) with a source, NotBundled, Malformed { reason },\n  LimitExceeded), implements std::error::Error, and drops\n  Clone/PartialEq/Eq. The findings returned by ComponentGraph::validate\n  move to a new GraphIssue enum (Clone + PartialEq + Eq, Display), with\n  LimitExceeded replacing the validation-limit Malformed strings.\n- B3: DjvmError::ComponentGraph carries the GraphError as its source\n  instead of a Debug string.\n- B3/B6: OptimizeError loses its blanket From<MutError>. Parse is the\n  input parse only; a new Rewrite(MutError) covers applying rewrites and\n  serialising. Verification(String) becomes Verification { reason:\n  VerificationFailure, source: Option<MutError> } with a new\n  VerificationFailure enum; Display text is unchanged.\n\nCall sites updated in validate.rs, fgbz_encode.rs, navm_encode.rs,\ndjvu_mut (MutError::Encode type name), lib.rs (doc link, GraphIssue\nre-export) and the djvm/djvu_encode/component_graph tests.\n\nBREAKING CHANGE: chunk_encode::EncodeError is renamed ChunkEncodeError.\ndjvu_encode::EncodeError::Unsupported no longer carries profile, size,\nmask or bundle failures; match the new variants. ComponentGraph::validate\nreturns Vec<GraphIssue>; GraphError lost its finding variants, Malformed\n(String) and Clone/PartialEq/Eq. DjvmError::ComponentGraph holds a\nGraphError. OptimizeError has no From<MutError>, gains Rewrite, and\nVerification is a struct variant.\n\n* feat(errors)!: typed error payloads, merged async render error, dead variants removed\n\nGroup B (errors) of the 1.0 API review (#993), rows B3, B5, B7, B8, B9\nfor the render, export, async, OCR, text-serialize, BZZ and pixmap\nerror types.\n\n- B3: RenderError::Jpeg carries the opaque djvu_render::JpegError\n  (Display + source) instead of a String; zune-jpeg stays private.\n- B3: TiffError::Encode carries the opaque tiff_export::TiffEncodeError;\n  new TiffError::Io(std::io::Error) receives sink write failures, both\n  from the G4 writer and from the tiff encoder's IoError.\n- B3: CbzError::Png(String) becomes CbzError::Encode(cbz::PngEncodeError).\n- B3: the Join(String) variants of AsyncPdfError, AsyncDjvmError and\n  AsyncRenderError carry djvu_async::JoinFailure (is_panic,\n  is_cancelled, Display, source = tokio JoinError).\n- B9: AsyncTileError is merged into AsyncRenderError, which gains\n  Tile(TileError); the djvu_async module doc no longer claims there is\n  no wrapper enum.\n- B8: OcrError::ManifestInvalid is removed; a malformed ocr-onnx\n  manifest returns InitFailed. ModelVerificationFailed stays, documented\n  as backend-neutral.\n- B7: BzzError::{ZpError, InvalidBwtIndex} and\n  TextSerializeError::{Text, Fmt} are removed (never constructed /\n  infallible String formatting).\n- B5: PixmapError no longer derives Copy or Hash.\n\nBREAKING CHANGE: RenderError::Jpeg, TiffError::Encode, the Join variants\nof AsyncPdfError/AsyncDjvmError/AsyncRenderError change payload;\nCbzError::Png is renamed to CbzError::Encode with a new payload; sink\nwrite failures of the TIFF writer are now TiffError::Io; AsyncTileError\nis removed (use AsyncRenderError); OcrError::ManifestInvalid,\nBzzError::ZpError, BzzError::InvalidBwtIndex, TextSerializeError::Text\nand TextSerializeError::Fmt are removed; PixmapError is no longer Copy\nor Hash.\n\n* docs(migration): describe the group B error changes for 1.0.0\n\nCollects the migration sections of the three group B commits into the\n1.0.0 section of docs/migration.md, marks rows B1-B10 done in\ndocs/api-review-1.0.md (and group A as merged in #1022), adds row B11\nfor two MutError variants that still drop their source, and lists the\nchange under the 1.0.0 intentional breaks in docs/api-compatibility.md.\n\nRefs #993",
          "timestamp": "2026-11-25T04:24:10+02:00",
          "tree_id": "ab17b0d365e729adaa36d99d5c71cec4ac35ce83",
          "url": "https://github.com/matyushkin/djvu-rs/commit/4985820be4267e2cba07278180fb0046cf5b5b01"
        },
        "date": 1795574878552,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 142000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7443000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47043000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45145000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hgijeon@gmail.com",
            "name": "Hyeon-Gi Jeon",
            "username": "hgijeon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8c5930497231beaf25dcf2b14ff66c5ef0b5d0da",
          "message": "feat!: expose DIRM page titles in component_directory (#1024)\n\n* feat!: expose DIRM page titles in component_directory\n\nDirmPayload::components() read each entry's title (flag 0x40) and\ndropped it, so callers could not resolve `#<title>` links, such as\nbookmarks that point to printed page numbers (`#1`, `#xv`) in scanned\nbooks. DirmComponent now keeps the title, and ComponentDirectoryEntry\nhas `title: String` (the id when the directory gives none). The\ndirectory writers are unchanged.\n\nBREAKING CHANGE: ComponentDirectoryEntry has a new public field `title`,\nso a struct literal of it needs the field.\n\n* fix: fall back to the id for an empty DIRM title; make ComponentDirectoryEntry non_exhaustive\n\nAn entry with flag 0x40 and a zero-length title now gets its id as the\ntitle, as DjVmDir::File::get_title does in DjVuLibre.",
          "timestamp": "2026-12-01T23:26:18+02:00",
          "tree_id": "3aebd52f15ddd72076bdb6f86dd7f200ac7ff359",
          "url": "https://github.com/matyushkin/djvu-rs/commit/8c5930497231beaf25dcf2b14ff66c5ef0b5d0da"
        },
        "date": 1796161745196,
        "tool": "cargo",
        "benches": [
          {
            "name": "bzz_decode",
            "value": 2630,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_decode_txtz",
            "value": 19500,
            "range": "± 184",
            "unit": "ns/iter"
          },
          {
            "name": "bzz_encode",
            "value": 88099,
            "range": "± 1729",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode",
            "value": 130260,
            "range": "± 661",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_first_chunk",
            "value": 705918,
            "range": "± 1463",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_corpus_bilevel",
            "value": 471244,
            "range": "± 1935",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_corpus_color",
            "value": 770982,
            "range": "± 3295",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_decode_large_600dpi",
            "value": 2697725,
            "range": "± 7777",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_decode_large_all_chunks",
            "value": 27286331,
            "range": "± 122775",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_large_page",
            "value": 8980364,
            "range": "± 110772",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray",
            "value": 7273632,
            "range": "± 167582",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct",
            "value": 2756721,
            "range": "± 4059",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub2",
            "value": 1663157,
            "range": "± 21010",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub2",
            "value": 637428,
            "range": "± 855",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/rgb_then_gray_sub4",
            "value": 427726,
            "range": "± 3752",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_gray_decode_large/gray_direct_sub4",
            "value": 169469,
            "range": "± 489",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub1_full_decode",
            "value": 6528350,
            "range": "± 112873",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub4_partial_decode",
            "value": 380812,
            "range": "± 545",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_to_rgb_colorbook/sub2_partial_decode",
            "value": 1459592,
            "range": "± 16722",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_color",
            "value": 1553682,
            "range": "± 6023",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_large_1024x1024",
            "value": 18247466,
            "range": "± 107113",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode",
            "value": 53130,
            "range": "± 245",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_multitile",
            "value": 2962250,
            "range": "± 7307",
            "unit": "ns/iter"
          },
          {
            "name": "jb2_encode_dict",
            "value": 1519550,
            "range": "± 6616",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color",
            "value": 1923363,
            "range": "± 12760",
            "unit": "ns/iter"
          },
          {
            "name": "segment_page_color_sauvola",
            "value": 7659300,
            "range": "± 36488",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality",
            "value": 3775379,
            "range": "± 17330",
            "unit": "ns/iter"
          },
          {
            "name": "encode_color_page_quality_bgheavy",
            "value": 39113782,
            "range": "± 961085",
            "unit": "ns/iter"
          },
          {
            "name": "encode_large/encode_color_page_quality_large",
            "value": 479677607,
            "range": "± 1205050",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_layered_shared",
            "value": 8968508,
            "range": "± 43632",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/encode_djvm_bundle_jb2",
            "value": 142916822,
            "range": "± 1558640",
            "unit": "ns/iter"
          },
          {
            "name": "encode_multipage/cluster_shared_symbols_517p",
            "value": 10136892860,
            "range": "± 23325718",
            "unit": "ns/iter"
          },
          {
            "name": "iw44_encode_gray_1024x1024",
            "value": 6173748,
            "range": "± 23931",
            "unit": "ns/iter"
          },
          {
            "name": "render_region_bilevel",
            "value": 6108551,
            "range": "± 107296",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/72",
            "value": 47781,
            "range": "± 191",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/144",
            "value": 471772,
            "range": "± 1664",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/300",
            "value": 1700268,
            "range": "± 8031",
            "unit": "ns/iter"
          },
          {
            "name": "render_page/dpi/600",
            "value": 6155523,
            "range": "± 32955",
            "unit": "ns/iter"
          },
          {
            "name": "render_coarse",
            "value": 907391,
            "range": "± 7233",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook",
            "value": 2994309,
            "range": "± 18921",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/full_render",
            "value": 3002957,
            "range": "± 7560",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/bg_only_warm",
            "value": 42,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_stages/mask_decode",
            "value": 4484311,
            "range": "± 24768",
            "unit": "ns/iter"
          },
          {
            "name": "render_colorbook_cold",
            "value": 12644152,
            "range": "± 61973",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_color",
            "value": 42728805,
            "range": "± 444414",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel",
            "value": 39512213,
            "range": "± 296808",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/72",
            "value": 1005473,
            "range": "± 5728",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/150",
            "value": 5284620,
            "range": "± 29826",
            "unit": "ns/iter"
          },
          {
            "name": "render_corpus_bilevel_dpi/dpi/300",
            "value": 39141412,
            "range": "± 379568",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/watchmaker_color",
            "value": 41467539,
            "range": "± 107986",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/watchmaker_color",
            "value": 30901615,
            "range": "± 84187",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/watchmaker_color",
            "value": 30750082,
            "range": "± 114177",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/watchmaker_color",
            "value": 2822630,
            "range": "± 4332",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/watchmaker_color",
            "value": 3037755,
            "range": "± 4694",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_pixmap/cable_bilevel",
            "value": 38835062,
            "range": "± 144721",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_into_reuse_buffer/cable_bilevel",
            "value": 27671033,
            "range": "± 62069",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/render_streaming_discard/cable_bilevel",
            "value": 27365774,
            "range": "± 65400",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/mask_decode/cable_bilevel",
            "value": 464237,
            "range": "± 1083",
            "unit": "ns/iter"
          },
          {
            "name": "render_native_stages/bg_to_rgb_warm/cable_bilevel",
            "value": 3042143,
            "range": "± 6075",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_native_cached",
            "value": 30717634,
            "range": "± 82597",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/bilevel_native_cached",
            "value": 27571876,
            "range": "± 67406",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_cached",
            "value": 2859726,
            "range": "± 3171",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/color_downscale_mixed_cached",
            "value": 12089471,
            "range": "± 64838",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/small_color_downscale_cached",
            "value": 22931,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "render_compositor_only/palette_native_cached",
            "value": 29522174,
            "range": "± 57920",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_dpi72",
            "value": 45807,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_dpi72",
            "value": 47051,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/thumbnail_half_bilinear",
            "value": 22950,
            "range": "± 143",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/thumbnail_half_bilinear",
            "value": 23792,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/colorbook_downscale",
            "value": 2862626,
            "range": "± 4569",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/colorbook_downscale",
            "value": 2934530,
            "range": "± 4753",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_color_native",
            "value": 30560149,
            "range": "± 19089",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_color_native",
            "value": 33031084,
            "range": "± 107542",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/direct_render_into/corpus_bilevel_native",
            "value": 27448958,
            "range": "± 42316",
            "unit": "ns/iter"
          },
          {
            "name": "render_row_scratch_ab/row_scratch_copy/corpus_bilevel_native",
            "value": 29920822,
            "range": "± 52455",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/bilinear",
            "value": 23503,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_0.5x/lanczos3",
            "value": 685088,
            "range": "± 1453",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/bilinear",
            "value": 8518186,
            "range": "± 16418",
            "unit": "ns/iter"
          },
          {
            "name": "render_scaled_large_colorbook/lanczos3",
            "value": 143068467,
            "range": "± 313554",
            "unit": "ns/iter"
          },
          {
            "name": "pdf_export_sequential",
            "value": 731278227,
            "range": "± 2916952",
            "unit": "ns/iter"
          },
          {
            "name": "export/pdf_flatdecode",
            "value": 1109508628,
            "range": "± 6197684",
            "unit": "ns/iter"
          },
          {
            "name": "parse_multipage_520p",
            "value": 2366719,
            "range": "± 8000",
            "unit": "ns/iter"
          },
          {
            "name": "iterate_pages_520p",
            "value": 884,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "open_and_render_first_page_520p",
            "value": 31598921,
            "range": "± 432154",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_first_page",
            "value": 20293877,
            "range": "± 529583",
            "unit": "ns/iter"
          },
          {
            "name": "render_large_doc_mid_page",
            "value": 21493341,
            "range": "± 444621",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_large_600dpi",
            "value": 2672212,
            "range": "± 8652",
            "unit": "ns/iter"
          },
          {
            "name": "decode_mask_mid_600dpi",
            "value": 19641749,
            "range": "± 56800",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_single_page",
            "value": 11604,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "text_extraction_cold",
            "value": 238775,
            "range": "± 2449",
            "unit": "ns/iter"
          },
          {
            "name": "shared_dict_mask_decode_30p",
            "value": 90638715,
            "range": "± 248351",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_bilevel_20p_128px_cold",
            "value": 11625777,
            "range": "± 18822",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_bilevel_20p_128px_cold",
            "value": 227133018,
            "range": "± 409012",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_th44_only_grid_color_6p_128px_cold",
            "value": 2216603,
            "range": "± 3915",
            "unit": "ns/iter"
          },
          {
            "name": "thumbnails_render_only_grid_color_6p_128px_cold",
            "value": 31208027,
            "range": "± 600675",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_newspaper",
            "value": 1339801,
            "range": "± 5328",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_mixed_layout",
            "value": 32924683,
            "range": "± 303783",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_map",
            "value": 28279785,
            "range": "± 309411",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cjk",
            "value": 28384131,
            "range": "± 257740",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_cyrillic",
            "value": 221674,
            "range": "± 627",
            "unit": "ns/iter"
          },
          {
            "name": "tier2_corpus_render/tier2_photo",
            "value": 7409651,
            "range": "± 174437",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_72",
            "value": 100000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 5279000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 35034000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 33919000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "517c1045409831b8078594f489e2235fc4dcee5b",
          "message": "fix(export): resolve #<title> outline links through DIRM page titles (#1028)\n\nThe PDF and EPUB exporters read every `#x` link as a page number. In a\nscanned book whose pages are titled with the printed page numbers, the\nbookmark `#1` opened the first scan, not the page titled `1`, and `#xv`\ndid not resolve at all.\n\nPageNames resolves a link in the order djview uses: page id, then\n`#+N` / `#-N`, then page title, then a page number, then the same name\nwithout spaces. The PDF outline, the EPUB table of contents and the EPUB\npage links use it. A document without page titles resolves as before.\n\nCloses #1026",
          "timestamp": "2026-12-02T01:19:29+02:00",
          "tree_id": "17a44e26eca6230428a201d569f0cc37c36e5ef8",
          "url": "https://github.com/matyushkin/djvu-rs/commit/517c1045409831b8078594f489e2235fc4dcee5b"
        },
        "date": 1796168714194,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 142000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7432000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 47071000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 45134000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leva.matyushkin@gmail.com",
            "name": "Leo Matyushkin",
            "username": "matyushkin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e5d520d4192273e69a69357f19ace48d86ab800",
          "message": "fix(ocr-onnx): keep lines in reading order and size boxes by region area (#1027)\n\n* fix(ocr-onnx): keep lines in reading order and size boxes by region area\n\nBoxes were sorted by their top-left corner, so pieces of one line that\nstarted a few pixels apart interleaved with the next line. The unclip\noffset used the bounding-box area, which overstates a slanted line and\nmade boxes swallow their neighbours.\n\nGroup boxes into lines by vertical centre, left to right within a line,\nand compute the offset from the component's pixel count.\n\nReal scans (#989 set): Latin CER 0.0633 -> 0.0152, Cyrillic 0.0300 -> 0.0293.\n\nRefs #1004\n\n* docs(ocr): record the causes and the new real-scan CER for #1004\n\nRefs #1004\n\n* docs(ocr-onnx): do not link a private item from a public doc comment",
          "timestamp": "2026-12-02T01:19:42+02:00",
          "tree_id": "f2f7d91fd0b14c3f1c79377c8109350fc487cff6",
          "url": "https://github.com/matyushkin/djvu-rs/commit/2e5d520d4192273e69a69357f19ace48d86ab800"
        },
        "date": 1796170171002,
        "tool": "cargo",
        "benches": [
          {
            "name": "djvulibre_render_dpi_72",
            "value": 142000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_150",
            "value": 7474000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 46637000,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "djvulibre_render_dpi_300",
            "value": 44977000,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}